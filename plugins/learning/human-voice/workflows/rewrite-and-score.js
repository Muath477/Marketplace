export const meta = {
  name: "rewrite-and-score",
  description: "Rewrite a text in a natural voice, score it with a separate auditor, and repeat until it passes, up to three rounds",
  phases: [{ title: "Write" }, { title: "Check" }],
};

const input = typeof args === "string" ? { text: args } : args || {};
if (!input.text) throw new Error("Missing input: text");

const longest = Math.min(input.max_rounds ?? 3, 4);
const text = { type: "string" };
const task = `Rewrite this for the channel ${input.channel ?? "chat"}. Keep every fact, number and name exactly. Add nothing. Voice file, if any: ${input.voice_file ?? "none"}. Source text: ${input.text}`;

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
      agentType: "human-voice:human-editor",
      schema: { type: "object", required: ["text"], properties: { text } },
    },
  );
  if (!written) throw new Error(`The writer stopped in round ${rounds}.`);
  draft = written.text;

  phase("Check");
  check = await agent(`Score out of 50. pass is true only at 35 or more. Compare with the source and list any fact that was added, lost or changed as a fix: ${input.text}. Text: ${draft}`, {
    label: `check ${rounds}`,
    phase: "Check",
    agentType: "human-voice:voice-auditor",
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
