export const meta = {
  name: "brief-and-check",
  description: "Write a study brief from real sources, have a separate auditor check facts and filler, and repeat until it passes, up to three rounds",
  phases: [{ title: "Write" }, { title: "Check" }],
};

const input = typeof args === "string" ? { topic: args } : args || {};
if (!input.topic) throw new Error("Missing input: topic");

const longest = Math.min(input.max_rounds ?? 3, 4);
const text = { type: "string" };
const task = `Write a study brief in Arabic on: ${input.topic}. Goal: ${input.goal ?? "exam"}. Open real sources and link the ones you used.`;

let draft = null;
let check = null;
let rounds = 0;
while (rounds < longest) {
  rounds += 1;
  phase("Write");
  const written = await agent(
    draft
      ? `${task} Repair this draft. Change only what the checker named. Draft: ${draft} Findings: ${JSON.stringify(check.fixes)}`
      : task,
    {
      label: `write ${rounds}`,
      phase: "Write",
      agentType: "study-brief:study-researcher",
      schema: { type: "object", required: ["text"], properties: { text } },
    },
  );
  if (!written) throw new Error(`The writer stopped in round ${rounds}.`);
  draft = written.text;

  phase("Check");
  check = await agent(`Score out of 50. Open the cited sources and check each definition, formula and unit. pass is true only at 35 or more with every claim supported. Text: ${draft}`, {
    label: `check ${rounds}`,
    phase: "Check",
    agentType: "study-brief:study-auditor",
    schema: {
      type: "object",
      required: ["pass", "score", "fixes"],
      properties: { pass: { type: "boolean" }, score: { type: "number" }, fixes: { type: "array", items: text } },
    },
  });
  if (!check) throw new Error(`The checker stopped in round ${rounds}. This draft was not checked: ${draft}`);
  if (check.pass) break;
}
log(check.pass ? `passed after ${rounds} rounds` : `still weak after ${rounds} rounds`);
return { text: draft, passed: check.pass, score: check.score, open_fixes: check.pass ? [] : check.fixes, rounds };
