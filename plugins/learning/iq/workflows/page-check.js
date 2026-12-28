export const meta = {
  name: "page-check",
  description: "Check a finished study page: measure it in a browser, audit its voice, and open the source of every claim. Changes nothing.",
  phases: [{ title: "Measure" }, { title: "Check" }, { title: "Join" }],
};

const input = typeof args === "string" ? { page: args } : args || {};
const page = input.page;
if (!page) throw new Error("no page given");
const plugin = input.plugin_dir || "the folder of the iq plugin";
const about = [`Plugin folder: ${plugin}`, `Page: ${page}`].join("\n");

const text = { type: "string" };
const measureShape = {
  type: "object",
  properties: { opened: { type: "boolean" }, output: text, clean: { type: "boolean" } },
  required: ["opened", "output", "clean"],
};
const voiceShape = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["continue", "stop"] },
    hits: { type: "array", items: { type: "object", properties: { sentence: text, tell: text, replacement: text }, required: ["sentence", "tell", "replacement"] } },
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
  properties: { report_md: text, arabic_summary: text },
  required: ["report_md", "arabic_summary"],
};

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Measure");
const measured = await ask(
  `Run python3 ${plugin}/scripts/check_page.py on this page and report its output as it is. Then read the page and list every claim that carries a number, a date or a version, with the source link it cites, numbered from 1.`,
  { label: "Measure the page", phase: "Measure", agentType: "iq:fact-checker", schema: measureShape },
);
log(measured.clean ? "the script found nothing" : "the script found something to fix");

phase("Check");
const [voice, facts] = await Promise.all([
  ask(`Read the Arabic of this page and find where it sounds model-written.`, {
    label: "Voice audit",
    phase: "Check",
    agentType: "iq:voice-auditor",
    schema: voiceShape,
  }),
  ask(`Open the source of every numbered claim on this page and answer by number.`, {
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
  `Write one report: what the script said, the claims to fix worst first, the voice hits with their replacements, and what the page already does well. Then at most seven short Arabic lines for Muath.
Script: ${measured.output}
Claims to fix: ${JSON.stringify(weak)}
Voice hits: ${JSON.stringify(voice.hits)}
Keep: ${voice.keep}`,
  { label: "Join the check", phase: "Join", agentType: "iq:voice-auditor", schema: joinShape },
);
log(joined.arabic_summary);
