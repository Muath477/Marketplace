export const meta = {
  name: "gist-and-check",
  description: "Write the gist of one material, check it for plain words and a human voice, and fix it once",
  phases: [{ title: "Write" }, { title: "Check" }, { title: "Fix" }],
};

const input = typeof args === "string" ? { material: args } : args || {};
if (!input.material) throw new Error("Missing input: material");
const about = `Material: ${input.material}\nPlugin folder: ${input.plugin_dir || "the fahm plugin folder"}`;

const text = { type: "string" };
const gistShape = { type: "object", properties: { gist_md: text }, required: ["gist_md"] };
const checkShape = { type: "object", properties: { notes: { type: "array", items: text } }, required: ["notes"] };

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Write");
const first = await ask("Write the gist of this material.", { label: "Gist", phase: "Write", agentType: "fahm:gist-writer", schema: gistShape });

phase("Check");
const checkers = [
  ["Plain words", "eli12:eli12-checker", "Check that a beginner understands this gist. A gist has no analogy, so skip analogy_power. List only the words or sentences a beginner would not get."],
  ["Human voice", "iq:voice-auditor", "Find where this gist sounds model-written. List only what to fix."],
];
const checks = await Promise.all(
  checkers.map(([label, agentType, task]) => agent(`${task}\n\n${first.gist_md}`, { label, phase: "Check", agentType, schema: checkShape }).catch(() => null)),
);
const answered = checks.filter(Boolean);
if (!answered.length) throw new Error("no checker answered, so the gist was not checked");
const notes = answered.flatMap((check) => check.notes);
log(`${notes.length} notes from ${answered.length} checkers`);
if (!notes.length) return { gist_md: first.gist_md, notes };

phase("Fix");
const fixed = await ask(`Fix only these notes in the gist.\nNotes: ${JSON.stringify(notes)}\nGist:\n${first.gist_md}`, {
  label: "Fix the gist",
  phase: "Fix",
  agentType: "fahm:gist-writer",
  schema: gistShape,
});
return { gist_md: fixed.gist_md, notes };
