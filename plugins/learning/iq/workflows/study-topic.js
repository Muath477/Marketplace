export const meta = {
  name: "study-topic",
  description: "Research a topic from several angles at once, write its sections, then check the voice and every cited claim before the page is built.",
  phases: [{ title: "Research" }, { title: "Write" }, { title: "Check" }, { title: "Join" }],
};

const input = typeof args === "string" ? { topic: args } : args || {};
const topic = input.topic;
if (!topic) throw new Error("no topic given");

const DEFAULT_ANGLES = [
  "what it is and the problem it solves",
  "how it works, step by step",
  "how it is used today, with real examples",
  "what it replaced and why",
  "where it breaks, and the common mistake",
];
const angles = input.angles || DEFAULT_ANGLES;
const workdir = input.workdir || `iq-notes/${input.slug || "topic"}`;
const plugin = input.plugin_dir || "the folder of the iq plugin";

const about = [`Plugin folder: ${plugin}`, `Topic: ${topic}`, `Working folder: ${workdir}`, `Today: ${input.today || "use the current date"}`].join("\n");

const text = { type: "string" };
const claim = {
  type: "object",
  properties: { claim: text, evidence: text, url: text, read: text },
  required: ["claim", "evidence", "url", "read"],
};
const researchShape = {
  type: "object",
  properties: { rows: { type: "array", items: claim }, unsettled: text },
  required: ["rows", "unsettled"],
};
const sectionShape = {
  type: "object",
  properties: { title: text, zbda: text, figure: text, body: text, why: text, sources: { type: "array", items: text } },
  required: ["title", "zbda", "body", "why", "sources"],
};
const voiceShape = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["continue", "stop"] },
    hits: { type: "array", items: { type: "object", properties: { sentence: text, tell: text, replacement: text }, required: ["sentence", "tell", "replacement"] } },
    word_counts: { type: "array", items: { type: "integer" } },
    score: { type: "integer" },
    keep: text,
  },
  required: ["verdict", "hits", "score", "keep"],
};
const factShape = {
  type: "object",
  properties: {
    rows: {
      type: "array",
      items: {
        type: "object",
        properties: { number: { type: "integer" }, answer: { type: "string", enum: ["supported", "partly", "not on the page", "contradicted", "dead link", "could not open"] }, quote: text, correction: text },
        required: ["number", "answer", "quote"],
      },
    },
  },
  required: ["rows"],
};
const joinShape = {
  type: "object",
  properties: { outline_md: text, arabic_summary: text },
  required: ["outline_md", "arabic_summary"],
};

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Research");
const research = await Promise.all(
  angles.map((angle) =>
    ask(`Research this angle only: ${angle}`, {
      label: `Research: ${angle}`,
      phase: "Research",
      agentType: "iq:topic-researcher",
      schema: researchShape,
    }).catch(() => null),
  ),
);
const found = research.filter(Boolean);
if (!found.length) throw new Error("no angle came back, so there is nothing to write from");
const rows = found.flatMap((one) => one.rows);
log(`${rows.length} sourced claims from ${found.length} of ${angles.length} angles`);

phase("Write");
const notes = JSON.stringify(rows);
const sections = (
  await Promise.all(
    angles.slice(0, found.length).map((angle, index) =>
      ask(`Write the section for this angle: ${angle}\nUse only these notes, and cite by their index.\n${notes}`, {
        label: `Write: ${angle}`,
        phase: "Write",
        agentType: "iq:section-writer",
        schema: sectionShape,
      }).catch(() => null),
    ),
  )
).filter(Boolean);
if (!sections.length) throw new Error("no section was written");
log(`${sections.length} sections written`);

phase("Check");
const prose = sections.map((one) => [one.title, one.zbda, one.body, one.why].join("\n")).join("\n\n");
const numbered = rows.map((row, index) => ({ number: index + 1, ...row }));
const [voice, facts] = await Promise.all([
  ask(`Read this text and find where it sounds model-written.\n\n${prose}`, {
    label: "Voice audit",
    phase: "Check",
    agentType: "iq:voice-auditor",
    schema: voiceShape,
  }),
  ask(`Open the link of every claim and answer by number.\n${JSON.stringify(numbered)}`, {
    label: "Fact check",
    phase: "Check",
    agentType: "iq:fact-checker",
    schema: factShape,
  }),
]);
const weak = facts.rows.filter((row) => row.answer !== "supported");
log(`voice ${voice.score}/50, ${voice.hits.length} tells; ${weak.length} claims to fix of ${facts.rows.length}`);

phase("Join");
const joined = await ask(
  `Join this into the outline the page will be built from: the sections in order, each with its zbda, figure note, body, why line and source numbers. Put the claims that are not supported in a list of their own with what to do about each. Then at most seven short Arabic lines for Muath.
Sections: ${JSON.stringify(sections)}
Voice hits: ${JSON.stringify(voice.hits)}
Claims to fix: ${JSON.stringify(weak)}
Unsettled: ${JSON.stringify(found.map((one) => one.unsettled))}`,
  { label: "Join the study", phase: "Join", agentType: "iq:section-writer", schema: joinShape },
);
log(joined.arabic_summary);
