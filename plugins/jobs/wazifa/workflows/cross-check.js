export const meta = {
  name: "cross-check",
  description: "Send a finished CV to the installed partner reviewers, drop any suggestion that adds a new fact, and join what is left",
  phases: [{ title: "Review" }, { title: "Facts" }, { title: "Join" }],
};

const input = typeof args === "string" ? { cv: args } : args || {};
const reviewers = [].concat(input.reviewers || ["job-hunt-skills", "resume-skills"]).slice(0, 3);
const about = [
  `CV: ${input.cv || "the newest CV in wazifa/jobs/"}`,
  `Job post: ${input.job || "the post saved beside the CV"}`,
  `Saved facts: ${input.facts || "wazifa/cv/cv.json"}`,
  `Partner list: ${input.plugin_dir || "the wazifa plugin folder"}/references/partners.md`,
].join("\n");

const text = { type: "string" };
const level = { type: "string", enum: ["P0", "P1", "P2"] };
const suggestion = {
  type: "object",
  properties: { level, where: text, now: text, change: text },
  required: ["level", "where", "now", "change"],
};
const reviewShape = {
  type: "object",
  properties: { installed: { type: "boolean" }, suggestions: { type: "array", items: suggestion } },
  required: ["installed", "suggestions"],
};
const factShape = {
  type: "object",
  properties: {
    rows: {
      type: "array",
      items: {
        type: "object",
        properties: { number: { type: "integer" }, answer: { type: "string", enum: ["keep", "drop"] }, source: text },
        required: ["number", "answer", "source"],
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

async function review(partner) {
  const reply = await agent(`Review this CV with the partner plugin "${partner}", using only its review skill from the partner list. Read only.\n\n${about}`, {
    label: partner,
    phase: "Review",
    agentType: "wazifa:partner-reviewer",
    schema: reviewShape,
  });
  if (!reply || !reply.installed) return null;
  return { partner, suggestions: reply.suggestions };
}

async function keepFacts(result) {
  if (!result || !result.suggestions.length) return result && { ...result, kept: [] };
  const numbered = result.suggestions.map((item, index) => ({ number: index + 1, ...item }));
  const check = await agent(`Check every numbered suggestion against the saved facts.\n${JSON.stringify(numbered)}\n\n${about}`, {
    label: `Facts ${result.partner}`,
    phase: "Facts",
    agentType: "wazifa:fact-keeper",
    schema: factShape,
  });
  if (!check) {
    log(`fact-keeper gave no answer, so ${result.partner} suggestions were dropped`);
    return { ...result, kept: [] };
  }
  const isKept = (item) => check.rows.some((row) => row.number === item.number && row.answer === "keep");
  return { ...result, kept: numbered.filter(isKept).map((item) => ({ ...item, partner: result.partner })) };
}

const results = (await pipeline(reviewers, review, keepFacts)).filter(Boolean);
const silent = reviewers.filter((name) => !results.some((result) => result.partner === name));
if (!results.length) throw new Error(`no partner answered: ${silent.join(", ")}`);
const kept = results.flatMap((result) => result.kept);
log(`${kept.length} kept, not installed or no answer: ${silent.join(", ") || "none"}`);

phase("Join");
const joined = await agent(
  `Join these CV suggestions into one list, worst first. Merge the same change raised by two partners and name both. Then at most five short Saudi Arabic lines.
Kept: ${JSON.stringify(kept)}
Did not run: ${JSON.stringify(silent)}`,
  { label: "Join", phase: "Join", schema: joinShape },
);
if (!joined) throw new Error("Join returned nothing");
return { suggestions: kept, silent, arabic_summary: joined.arabic_summary, files: [{ path: `${input.report_dir || "wazifa/rooms"}/cross-check.md`, content: `${joined.report_md.trim()}\n` }] };
