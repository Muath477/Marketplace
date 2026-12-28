export const meta = {
  name: "pr-check-flow",
  description: "Read a change from three sides apart, try to disprove every finding, and return a short verdict with draft comments",
  phases: [{ title: "Read" }, { title: "Disprove" }],
};

const input = typeof args === "string" ? { change: args } : args || {};
if (!input.change) throw new Error("Missing input: change, a branch, a range such as main...HEAD, or a saved diff file");

const text = { type: "string" };
const findings = {
  type: "object",
  required: ["findings"],
  properties: {
    findings: {
      type: "array",
      items: { type: "object", required: ["file", "line", "input", "result", "blocks"], properties: { file: text, line: { type: "integer" }, input: text, result: text, blocks: { type: "boolean" } } },
    },
  },
};
const sides = [
  "behavior: does it do what its title says, and which case did nobody try",
  "safety: login, other people's records, secrets, files, money, deletes",
  "size: what is here that the request did not need, and what a reader will not understand",
];
const where = `Repository: ${input.repo_dir ?? "."}. Change: ${input.change}. What was asked: ${input.request ?? "read the commit messages"}.`;

const checked = await pipeline(
  sides,
  (side) => agent(`${where} Your side: ${side}.`, { label: side.split(":")[0], phase: "Read", agentType: "github:pr-reader", schema: findings }),
  (found, side) =>
    found &&
    agent(`${where} Try to prove each finding wrong by reading the code around it or running it. Drop what you disprove. Findings: ${JSON.stringify(found.findings)}`, {
      label: `disprove: ${side.split(":")[0]}`,
      phase: "Disprove",
      schema: findings,
    }),
);
const kept = checked.filter(Boolean).flatMap((one) => one.findings);
const notRead = sides.filter((_, number) => !checked[number]).map((side) => side.split(":")[0]);
const blocking = kept.filter((one) => one.blocks);
return {
  verdict: notRead.length ? "not finished" : blocking.length ? "fix first" : "ready",
  blocking,
  notes: kept.filter((one) => !one.blocks),
  sides_not_read: notRead,
  next: "Show him the findings. Post nothing without his yes.",
};
