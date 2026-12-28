export const meta = {
  name: "code-gate-panel",
  description: "Five reviewers read the same code blind, answer each other, and a manager gives one verdict",
  phases: [
    { title: "1. Blind Round 1 (5 Reviewers)" },
    { title: "2. Adversarial Round 2 Debate" },
    { title: "3. Final Panel Decision & Review Log" },
  ],
};

const input = typeof args === "string" ? { target_path: args } : args || {};

if (!input.target_path) throw new Error("Missing input: target_path");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const targetPath = input.target_path;
const scopePath = input.scope_path ?? "scope.json";
const testCommand = input.test_command ?? "";
const seats = [
  [
    "length",
    "Is it as short as possible while correct? Check line counts, dead code, duplication; propose cuts only.",
  ],
  [
    "syntax",
    "Does it parse, compile, lint, and type check? Quote real tool outputs and verify library APIs.",
  ],
  ["logic", "Trace normal, edge (empty, zero, long, Arabic), and invalid inputs by hand and execution."],
  [
    "scope",
    "Map every file, function, option, dependency, and output back to scope.json; flag extras or omissions.",
  ],
  [
    "reader",
    "Read top to bottom as a weak-to-good programmer; flag confusing names, nesting, or clever chains.",
  ],
];
const findingSchema = {
  type: "object",
  properties: {
    seat: { type: "string" },
    approved: { type: "boolean" },
    findings: { type: "array", items: { type: "string" } },
  },
  required: ["seat", "approved", "findings"],
};
phase("1. Blind Round 1 (5 Reviewers)");
const round1 = (
  await parallel(
    seats.map(
      (s) => () =>
        ask(
          `You are seat '${s[0]}' in Round 1 blind review of ${targetPath}.
Your question: ${s[1]}
Scope file: ${scopePath} | Test command: ${testCommand || "(none)"}
Work alone. Cite exact file:line for every finding. Never edit code or propose new features.`,
          { label: `R1: ${s[0]}`, agentType: "code:code-gate-reviewer", schema: findingSchema },
        ),
    ),
  )
).filter(Boolean);
phase("2. Adversarial Round 2 Debate");
const round2 = (
  await parallel(
    seats.map(
      (s) => () =>
        ask(
          `You are seat '${s[0]}' in Round 2 debate of ${targetPath}.
Review all peer Round 1 findings:
${JSON.stringify(round1)}
For every conflicting finding answer agree, disagree, or withdraw with <=2 evidence-backed sentences. Never use empty praise.`,
          { label: `R2: ${s[0]}`, agentType: "code:code-gate-reviewer", schema: findingSchema },
        ),
    ),
  )
).filter(Boolean);
phase("3. Final Panel Decision & Review Log");
const decision = await ask(
  `Consolidate Round 1 and Round 2 into review-log.md decisions and a final verdict for ${targetPath}.
Default rulings: correctness beats shorter code; plain loops beat clever short forms while within limits; unrequested extras are removed and moved to Suggestions.
Round 2 reports:
${JSON.stringify(round2)}`,
  {
    label: "Gate Manager",
    schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        review_log_md: { type: "string" },
        arabic_summary: { type: "string" },
      },
      required: ["verdict", "review_log_md", "arabic_summary"],
    },
  },
);
log(decision.arabic_summary);
return { round1: round1, round2: round2, decision: decision };
