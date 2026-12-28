export const meta = {
  name: "code-simplify-flow",
  description: "Simplify working code without changing its behavior, with tests before and after",
  phases: [
    { title: "1. Lock Baseline Behavior" },
    { title: "2. Behavior-Preserving Simplification" },
    { title: "3. Independent Gate Verification" },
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
const testCommand = input.test_command ?? "";
phase("1. Lock Baseline Behavior");
const baseline = await ask(
  `Verify baseline behavior on ${targetPath} before any refactoring.
Run '${testCommand || "tests and smoke check"}' and run code_limits_scan. Do not edit files yet.`,
  {
    label: "Baseline Check",
    agentType: "code:code-verifier",
    schema: {
      type: "object",
      properties: {
        baseline_green: { type: "boolean" },
        baseline_output: { type: "string" },
        lines_before: { type: "integer" },
      },
      required: ["baseline_green", "baseline_output", "lines_before"],
    },
  },
);
if (!baseline.baseline_green) {
  log("الاختبارات الأساسية فاشلة قبل التبسيط — أوقف التعديل وأصلح الخطأ أولاً.");
  return { aborted: true, baseline: baseline };
} else {
  phase("2. Behavior-Preserving Simplification");
  const simplified = await ask(
    `Refactor ${targetPath} into Muath's beginner-readable weak-to-good style WITHOUT changing behavior:
- Strip all comments and docstrings
- Flatten nested comprehensions, ternaries, and reduce chains into plain loops
- Split functions >20 lines and files >120 code lines
- Replace generic names (handleData/processItem/utils/helpers) with domain names
- Delete dead code and pass-through wrappers
Re-run '${testCommand || "tests"}' to prove behavior is preserved.`,
    {
      label: "Code Simplifier",
      agentType: "code:code-simplifier",
      schema: {
        type: "object",
        properties: {
          changed_files: { type: "array", items: { type: "string" } },
          lines_after: { type: "integer" },
          tests_green: { type: "boolean" },
        },
        required: ["changed_files", "lines_after", "tests_green"],
      },
    },
  );
  phase("3. Independent Gate Verification");
  const verify = await ask(
    `Audit simplified files ${JSON.stringify(simplified.changed_files)} in ${targetPath} without editing code.
Run '${testCommand || "tests"}' and code_gate.py check. Confirm zero comments, zero banned names, and zero blockers.`,
    {
      label: "Final Verifier",
      agentType: "code:code-verifier",
      schema: {
        type: "object",
        properties: {
          verdict: { type: "string" },
          blockers: { type: "array", items: { type: "string" } },
          arabic_summary: { type: "string" },
        },
        required: ["verdict", "blockers", "arabic_summary"],
      },
    },
  );
  log(verify.arabic_summary);
  return { baseline: baseline, simplified: simplified, verify: verify };
}
