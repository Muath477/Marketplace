export const meta = {
  name: "code-build",
  description: "Build a small feature test-first from a scope card, then have five reviewers check it",
  phases: [
    { title: "1. Scope Card & Plan" },
    { title: "2. Red -> Green TDD Implementation" },
    { title: "3. Parallel 5-Reviewer Code Gate Audit" },
    { title: "4. Ship Verdict & Arabic Handover" },
  ],
};

const input = typeof args === "string" ? { task: args } : args || {};

if (!input.task) throw new Error("Missing input: task");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const task = input.task;
const targetDir = input.target_dir ?? ".";
const allowedFiles = input.allowed_files ?? {};
const maxCodeLines = Number(input.max_code_lines ?? 150);
const testCommand = input.test_command ?? "";
phase("1. Scope Card & Plan");
const scope = await ask(
  `Prepare a minimal Scope Card for Muath's coding style in ${targetDir}:
Task: ${task}
Suggested allowed_files: ${allowedFiles.length ? allowedFiles : "(choose minimal files, one file per page)"}
Max budget: ${maxCodeLines} lines.
Enforce max 20 lines/function, max 120 code lines/file, domain names, zero comments, zero banned helper files.`,
  {
    label: "Scope Card Planner",
    schema: {
      type: "object",
      properties: {
        scope_json: { type: "string" },
        failing_test_spec: { type: "string" },
        files: { type: "array", items: { type: "string" } },
      },
      required: ["scope_json", "failing_test_spec", "files"],
    },
  },
);
phase("2. Red -> Green TDD Implementation");
const impl = await ask(
  `Implement strictly inside Scope Card in ${targetDir}:
${scope.scope_json}
1) Write failing behavioral test first (${scope.failing_test_spec}) and run to prove red.
2) Write minimal beginner-readable code (plain loops, early returns, max 20 lines/fn, max 120 lines/file, 1 file per page, zero comments, zero AI attribution).
3) Run '${testCommand || "tests"}' and confirm green.`,
  {
    label: "Code Writer",
    agentType: "code:code-writer",
    schema: {
      type: "object",
      properties: {
        changed_files: { type: "array", items: { type: "string" } },
        test_output: { type: "string" },
        all_green: { type: "boolean" },
      },
      required: ["changed_files", "test_output", "all_green"],
    },
  },
);
phase("3. Parallel 5-Reviewer Code Gate Audit");
const seats = [
  ["length", "Audit line counts, function/file lengths, duplication, and dead code."],
  ["syntax", "Run parser, compiler, linter, and type checker; verify API calls."],
  ["logic", "Trace normal, edge (empty/zero/long/Arabic), and invalid inputs."],
  ["scope", "Trace every file, function, option, and dependency back to scope.json."],
  ["reader", "Verify weak-to-good developer readability on one top-to-bottom pass."],
];
const audits = (
  await parallel(
    seats.map(
      (s) => () =>
        ask(
          `Audit files ${JSON.stringify(impl.changed_files)} in ${targetDir} as seat '${s[0]}' (${s[1]}).
Scope Card:
${scope.scope_json}
Also check code_gate.py check output. Never edit production code. Report file:line blockers only.`,
          {
            label: `Gate Seat: ${s[0]}`,
            agentType: "code:code-gate-reviewer",
            schema: {
              type: "object",
              properties: {
                seat: { type: "string" },
                approved: { type: "boolean" },
                blockers: { type: "array", items: { type: "string" } },
              },
              required: ["seat", "approved", "blockers"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("4. Ship Verdict & Arabic Handover");
const shipReady = impl.all_green && audits.every((a) => a.approved && !a.blockers);
const summary = await ask(
  `Summarize this build run in <=6 crisp Saudi Arabic lines (status=${shipReady ? "SHIP" : "FIX_REQUIRED"}, changed_files=${JSON.stringify(impl.changed_files)}, blockers=${JSON.stringify(audits.flatMap((a) => a.blockers))}).`,
  {
    label: "Handover Summary",
    schema: {
      type: "object",
      properties: { arabic_summary: { type: "string" } },
      required: ["arabic_summary"],
    },
  },
);
log(summary.arabic_summary);
return {
  ship_ready: shipReady,
  scope: scope,
  impl: impl,
  audits: audits,
  arabic_summary: summary.arabic_summary,
};
