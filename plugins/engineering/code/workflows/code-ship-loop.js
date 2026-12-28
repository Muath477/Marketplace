export const meta = {
  name: "code-ship-loop",
  description: "Scope card, tests first, a fix loop until green, five blind reviewers checked by refuters, then a simplify pass that keeps tests green",
  phases: [
    { title: "Scope card" },
    { title: "Tests first" },
    { title: "Green loop" },
    { title: "Blind review" },
    { title: "Refute findings" },
    { title: "Simplify and verify" },
    { title: "Verdict" },
  ],
};

const input = typeof args === "string" ? { task: args } : args || {};
if (!input.task) throw new Error("Missing input: task (what the code must do)");

const task = input.task;
const targetDir = input.target_dir || ".";
const codeLanguage = input.code_language || "auto";
const maxCodeLines = Number(input.max_code_lines || 150);
const NO_GIT = "Never run git commit, git push or any history change. Add no comments and no AI attribution.";

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const testRunSchema = {
  type: "object",
  properties: {
    test_command: { type: "string" },
    passed: { type: "integer" },
    broken: { type: "integer" },
    output_tail: { type: "string" },
  },
  required: ["test_command", "passed", "broken", "output_tail"],
};

function runTests(command, label) {
  return ask(
    `In ${targetDir}, run exactly: ${command}
Do not edit any file. Count passed and broken (failed plus errors) from the real output; the code_test_tally tool can read it. Return the last 30 lines as output_tail.`,
    { label, agentType: "code:code-verifier", schema: testRunSchema },
  );
}

phase("Scope card");
const scope = await ask(
  `Write a Scope Card for this task in ${targetDir}: ${task}
Language: ${codeLanguage} (auto means follow the project, else Python). Budget: ${maxCodeLines} code lines.
Use the code_scope_card_init tool to save scope.json. List the fewest files (one file per page), 3 to 5 examples (normal, edge with empty or Arabic input, invalid), and the test command.`,
  {
    label: "Scope card",
    schema: {
      type: "object",
      properties: {
        files: { type: "array", items: { type: "string" } },
        examples: { type: "array", items: { type: "string" } },
        test_command: { type: "string" },
        not_doing: { type: "array", items: { type: "string" } },
      },
      required: ["files", "examples", "test_command"],
    },
  },
);
const testCommand = input.test_command || scope.test_command;
log(`Scope: ${scope.files.length} files, budget ${maxCodeLines} lines`);

phase("Tests first");
await ask(
  `Write only the tests for: ${task}
Cover these examples: ${JSON.stringify(scope.examples)}. Files allowed: ${JSON.stringify(scope.files)}.
Write no production code yet. ${NO_GIT}`,
  { label: "Test writer", agentType: "code:code-writer" },
);
const red = await runTests(testCommand, "Red run");
log(`Red run: ${red.broken} broken, ${red.passed} passed`);

phase("Green loop");
let lastRun = red;
let rounds = 0;
for (let round = 1; round <= 3; round++) {
  if (lastRun.broken === 0 && lastRun.passed > 0) break;
  rounds = round;
  await ask(
    `Make the failing tests pass with the least plain code. Task: ${task}
Files allowed: ${JSON.stringify(scope.files)}. Never edit the tests to make them pass.
Last test output:
${lastRun.output_tail}
${NO_GIT}`,
    { label: `Writer round ${round}`, agentType: "code:code-writer" },
  );
  const run = await runTests(testCommand, `Test run ${round}`);
  const progress = run.broken < lastRun.broken;
  log(`Round ${round}: ${run.broken} broken (was ${lastRun.broken})`);
  lastRun = run;
  if (!progress) break;
}
const green = lastRun.broken === 0 && lastRun.passed > 0;

phase("Blind review");
const seats = [
  ["length", "Line counts, dead code, duplication, functions over 20 lines."],
  ["syntax", "Parser, linter and type checker output; library calls that do not exist."],
  ["logic", "Normal, empty, zero, long, Arabic and invalid inputs traced by hand."],
  ["scope", "Every file, function and option traced back to the scope card; extras and gaps."],
  ["reader", "A weak-to-good reader going top to bottom: names, nesting, clever chains."],
];
const findingSchema = {
  type: "object",
  properties: {
    findings: {
      type: "array",
      items: {
        type: "object",
        properties: {
          file: { type: "string" },
          line: { type: "integer" },
          problem: { type: "string" },
          fix: { type: "string" },
        },
        required: ["file", "line", "problem", "fix"],
      },
    },
  },
  required: ["findings"],
};
const reviews = await parallel(
  seats.map(([seat, lens]) => () =>
    ask(
      `You are the '${seat}' seat. Review ${JSON.stringify(scope.files)} in ${targetDir} alone. Lens: ${lens}
Report only real problems with file and line. Never edit files.`,
      { label: `Seat ${seat}`, agentType: "code:code-gate-reviewer", schema: findingSchema },
    ),
  ),
);
const findings = reviews.filter(Boolean).flatMap((review) => review.findings).slice(0, 15);
log(`${findings.length} findings to test`);

phase("Refute findings");
const refuterSchema = {
  type: "object",
  properties: { holds: { type: "boolean" }, evidence: { type: "string" } },
  required: ["holds", "evidence"],
};
const judged = await pipeline(findings, (finding) =>
  parallel(
    [1, 2, 3].map((refuter) => () =>
      agent(
        `Try to prove this review finding wrong by reading ${finding.file} around line ${finding.line} and running code if needed:
${finding.problem}
Answer holds=false if the code is fine or the finding is outside the scope card. Never edit files.`,
        { label: `Refuter ${refuter}`, agentType: "code:code-gate-reviewer", schema: refuterSchema },
      ),
    ),
  ).then((votes) => {
    const holdVotes = votes.filter((vote) => vote && vote.holds).length;
    return { ...finding, survived: holdVotes >= 2 };
  }),
);
const confirmed = judged.filter(Boolean).filter((finding) => finding.survived);
const dropped = judged.filter(Boolean).filter((finding) => !finding.survived);
log(`${confirmed.length} findings survived, ${dropped.length} dropped`);

phase("Simplify and verify");
if (confirmed.length > 0 || green) {
  await ask(
    `Fix these confirmed findings, then simplify the code without changing behavior: ${JSON.stringify(confirmed)}
Files: ${JSON.stringify(scope.files)}. Run "${testCommand}" after each edit and undo any edit that turns a test red. ${NO_GIT}`,
    { label: "Simplifier", agentType: "code:code-simplifier" },
  );
}
const finalRun = await runTests(testCommand, "Final run");
const finalGreen = finalRun.broken === 0 && finalRun.passed > 0;

phase("Verdict");
const verdict = finalGreen ? "ship" : "fix";
const summary = [
  `الحكم: ${verdict === "ship" ? "جاهز للتسليم" : "يحتاج إصلاح"}`,
  `الاختبارات: ${finalRun.passed} ناجح و${finalRun.broken} فاشل بعد ${rounds} جولة إصلاح`,
  `المراجعون: ${confirmed.length} ملاحظة ثبتت و${dropped.length} سقطت عند التفنيد`,
  "ما فيه أي commit أو push، التسليم ينتظر موافقتك",
].join("\n");
log(summary);
return {
  verdict,
  files: scope.files,
  test_command: testCommand,
  tests: { red: red.broken, final_passed: finalRun.passed, final_broken: finalRun.broken, fix_rounds: rounds },
  confirmed_findings: confirmed,
  dropped_findings: dropped,
  summary_ar: summary,
};
