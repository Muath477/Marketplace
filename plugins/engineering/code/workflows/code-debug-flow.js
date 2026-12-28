export const meta = {
  name: "code-debug-flow",
  description:
    "Debate three possible causes of a bug, prove the real one, fix it once and lock a regression test",
  phases: [
    { title: "1. 3-Way Bug Hypothesis Debate" },
    { title: "2. Reproduce, Fix in Muath Style & Lock Regression Test" },
    { title: "3. Independent Code Gate & Verification" },
  ],
};

const input = typeof args === "string" ? { bug_description: args } : args || {};

if (!input.bug_description) throw new Error("Missing input: bug_description");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const bugDescription = input.bug_description;
const workdir = input.workdir ?? ".";
const reproCommand = input.repro_command ?? "";
phase("1. 3-Way Bug Hypothesis Debate");
const hypotheses = [
  ["data-cause", "Bad input, malformed state, schema mismatch, or Arabic/UTF-8 encoding issue."],
  ["logic-cause", "Control flow bug, off-by-one boundary, async ordering race, or wrong assumption."],
  ["environment-cause", "Config, permissions, package version, runtime mismatch, or external I/O."],
];
const hypSchema = {
  type: "object",
  properties: {
    lane: { type: "string" },
    hypothesis: { type: "string" },
    cheapest_disproof_test: { type: "string" },
    suspected_files: { type: "array", items: { type: "string" } },
  },
  required: ["lane", "hypothesis", "cheapest_disproof_test", "suspected_files"],
};
const r1Hyps = (
  await parallel(
    hypotheses.map(
      (h) => () =>
        ask(
          `Investigate ${workdir} read-only for bug: ${bugDescription}
Repro: ${reproCommand || "(none)"}
Assigned lens: ${h[0]} — ${h[1]}`,
          { label: `Hyp: ${h[0]}`, agentType: "code:code-debugger", schema: hypSchema },
        ),
    ),
  )
).filter(Boolean);
const ranked = await ask(
  `Rank these 3 hypotheses #1, #2, #3 by probability and cheapest disproof for '${bugDescription}':
${JSON.stringify(r1Hyps)}`,
  {
    label: "Hypothesis Judge",
    schema: {
      type: "object",
      properties: {
        ranked_hypotheses: { type: "array", items: { type: "string" } },
        first_check: { type: "string" },
      },
      required: ["ranked_hypotheses", "first_check"],
    },
  },
);
phase("2. Reproduce, Fix in Muath Style & Lock Regression Test");
const fixRes = await ask(
  `Debug ${workdir} systematically:
Bug: ${bugDescription}
Repro: ${reproCommand || "(build minimal failing repro)"}
Ranked hypotheses: ${JSON.stringify(ranked)}
1) Prove minimal failing reproduction first (red).
2) Test one hypothesis at a time until true root cause is proven.
3) Apply ONE minimal fix in weak-to-good style (max 20 lines/fn, zero comments, zero AI attribution).
4) Lock a regression test and run relevant tests (green).`,
  {
    label: "Root-Cause Debugger",
    agentType: "code:code-debugger",
    schema: {
      type: "object",
      properties: {
        root_cause_file_line: { type: "string" },
        minimal_fix_files: { type: "array", items: { type: "string" } },
        regression_output: { type: "string" },
        fixed: { type: "boolean" },
      },
      required: ["root_cause_file_line", "minimal_fix_files", "regression_output", "fixed"],
    },
  },
);
phase("3. Independent Code Gate & Verification");
const verify = await ask(
  `Independently inspect fixed files ${JSON.stringify(fixRes.minimal_fix_files)} in ${workdir} without editing code.
Verify root cause fixed cleanly, regression test runs green, max 20 lines/fn, zero comments, zero AI attribution. Write <=6 Arabic lines.`,
  {
    label: "Verifier",
    agentType: "code:code-verifier",
    schema: {
      type: "object",
      properties: { verdict: { type: "string" }, arabic_summary: { type: "string" } },
      required: ["verdict", "arabic_summary"],
    },
  },
);
log(verify.arabic_summary);
return { ranked: ranked, fix: fixRes, verify: verify };
