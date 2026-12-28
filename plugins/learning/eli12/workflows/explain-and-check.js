export const meta = {
  name: "explain-and-check",
  description: "Explain a topic simply, have a separate checker test it, and rewrite until it passes, up to three rounds",
  phases: [{ title: "Write" }, { title: "Check" }],
};

const input = typeof args === "string" ? { topic: args } : args || {};
if (!input.topic) throw new Error("Missing input: topic");

const longest = Math.min(input.max_rounds ?? 3, 4);
const text = { type: "string" };
const task = `Explain this so a smart 12-year-old gets it, in the language of the request, bottom line first, one everyday comparison: ${input.topic}. Reader: ${input.reader ?? "no background at all"}.`;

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
      agentType: "eli12:eli12-tutor",
      schema: { type: "object", required: ["text"], properties: { text } },
    },
  );
  if (!written) throw new Error(`The writer stopped in round ${rounds}.`);
  draft = written.text;

  phase("Check");
  check = await agent(`Score out of 50. pass is true only at 35 or more with no axis under 7. Also say whether the comparison would teach something false. Text: ${draft}`, {
    label: `check ${rounds}`,
    phase: "Check",
    agentType: "eli12:eli12-checker",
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
