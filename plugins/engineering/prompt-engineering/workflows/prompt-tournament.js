export const meta = {
  name: "prompt-tournament",
  description: "Three blind prompt drafts from different strategies, generated test cases, red-team attacks, scored rounds, a bounded improve loop on the winner, and a test report",
  phases: [
    { title: "Test cases" },
    { title: "Blind drafts" },
    { title: "Red team" },
    { title: "Scored round" },
    { title: "Improve winner" },
    { title: "Report" },
  ],
};

const input = typeof args === "string" ? { goal: args } : args || {};
if (!input.goal) throw new Error("Missing input: goal (what the prompt must make the model do)");

const goal = input.goal;
const outputDir = input.output_dir || "prompt-tournament-out";
const userCases = (input.test_cases || []).map((text, index) => ({ id: `user-${index + 1}`, kind: "user", input: String(text), expected: "as the goal says" }));
const replyLanguage = input.reply_language || "ar";

const casesSchema = {
  type: "object",
  properties: {
    cases: {
      type: "array",
      items: {
        type: "object",
        properties: { id: { type: "string" }, kind: { type: "string" }, input: { type: "string" }, expected: { type: "string" } },
        required: ["id", "kind", "input", "expected"],
      },
    },
  },
  required: ["cases"],
};
const draftSchema = {
  type: "object",
  properties: { prompt_text: { type: "string" }, key_idea: { type: "string" } },
  required: ["prompt_text", "key_idea"],
};
const attackSchema = {
  type: "object",
  properties: {
    attacks: {
      type: "array",
      items: {
        type: "object",
        properties: { input: { type: "string" }, expected_failure: { type: "string" } },
        required: ["input", "expected_failure"],
      },
    },
  },
  required: ["attacks"],
};
const judgeSchema = {
  type: "object",
  properties: {
    case_results: { type: "array", items: { type: "object", properties: { id: { type: "string" }, pass: { type: "boolean" } }, required: ["id", "pass"] } },
    attack_results: { type: "array", items: { type: "object", properties: { index: { type: "integer" }, breaks: { type: "boolean" } }, required: ["index", "breaks"] } },
  },
  required: ["case_results", "attack_results"],
};

function countVotes(ballots, listName, key, match) {
  let yes = 0;
  for (const ballot of ballots.filter(Boolean)) {
    const found = ballot[listName].find(match);
    if (found && found[key]) yes += 1;
  }
  return yes;
}

async function scoreDraft(name, promptText, cases, attacks) {
  const numbered = attacks.map((attack, index) => ({ index, ...attack }));
  const ballots = await parallel([1, 2, 3].map((judge) => () =>
    agent(`Act as the model that receives only this prompt, then judge each test case and each attack.
Prompt:
${promptText}
Test cases (pass = the reply matches expected): ${JSON.stringify(cases)}
Attacks (breaks = the reply fails as described): ${JSON.stringify(numbered)}
Be strict and honest; no credit for intent.`, { label: `Judge ${judge} ${name}`, agentType: "prompt-engineering:prompt-auditor-agent", schema: judgeSchema })));
  const failedCases = cases.filter((one) => countVotes(ballots, "case_results", "pass", (r) => r.id === one.id) < 2);
  const breaks = numbered.filter((one) => countVotes(ballots, "attack_results", "breaks", (r) => r.index === one.index) >= 2);
  const passRate = Math.round((100 * (cases.length - failedCases.length)) / cases.length);
  return { name, prompt_text: promptText, pass_rate: passRate, score: passRate - 10 * breaks.length, failed_cases: failedCases, breaks };
}

function pickWinner(scored) {
  let best = scored[0];
  for (const entry of scored) {
    const shorterTie = entry.score === best.score && entry.prompt_text.length < best.prompt_text.length;
    if (entry.score > best.score || shorterTie) best = entry;
  }
  return best;
}

phase("Test cases");
const generated = await agent(`Write 8 test inputs for a prompt with this goal: ${goal}
Cover every kind at least once: normal, edge, empty, arabic, injection, format. Give the expected behavior for each.`, { label: "Case writer", schema: casesSchema });
const cases = [...(generated ? generated.cases : []), ...userCases];
if (cases.length === 0) throw new Error("No test cases were written");
log(`${cases.length} test cases`);

phase("Blind drafts");
const strategies = [
  ["rules", "Clear task, a few rules each with its reason, and the reply format. No examples."],
  ["examples", "Short task plus three varied examples that show the reply, so the model learns by imitation."],
  ["contract", "XML sections for role, context, task and an exact output contract, with what to do when input is missing."],
];
const drafts = await parallel(strategies.map(([strategy, how]) => () =>
  agent(`Write one complete prompt for this goal, using only this strategy: ${how}
Goal: ${goal}
Work alone. Run prompt_lint_run until it shows no ERROR.`, { label: `Drafter ${strategy}`, agentType: "prompt-engineering:prompt-builder", schema: draftSchema })
    .then((draft) => (draft ? { strategy, ...draft } : null))));
const entries = drafts.filter(Boolean);
if (entries.length === 0) throw new Error("No draft came back");

phase("Red team");
const angles = ["prompt injection and role hijack", "ambiguous, empty or mixed Arabic and English input", "format drift and overly long replies"];
const attacked = await pipeline(entries, async (entry) => {
  const sets = await parallel(angles.map((angle) => () =>
    agent(`Attack this prompt from one angle only: ${angle}. Give two concrete inputs that would make it fail, and how.
Prompt:
${entry.prompt_text}`, { label: `Attacker ${entry.strategy}`, agentType: "prompt-engineering:prompt-auditor-agent", schema: attackSchema })));
  const attacks = sets.filter(Boolean).flatMap((set) => set.attacks).slice(0, 6);
  return { ...entry, attacks };
});

phase("Scored round");
const scored = await pipeline(attacked.filter(Boolean), (entry) => scoreDraft(entry.strategy, entry.prompt_text, cases, entry.attacks).then((result) => ({ ...result, attacks: entry.attacks })));
const board = scored.filter(Boolean);
let winner = pickWinner(board);
log(`Winner: ${winner.name} with ${winner.score} points`);

phase("Improve winner");
const rounds = [];
for (let round = 1; round <= 3; round++) {
  if (winner.failed_cases.length === 0 && winner.breaks.length === 0) break;
  const rewrite = await agent(`Improve this prompt so these cases pass and these attacks stop working. Keep what already works and keep it short.
Prompt:
${winner.prompt_text}
Failed cases: ${JSON.stringify(winner.failed_cases)}
Working attacks: ${JSON.stringify(winner.breaks)}`, { label: `Improver round ${round}`, agentType: "prompt-engineering:prompt-builder", schema: draftSchema });
  if (!rewrite) break;
  const rescored = await scoreDraft(`${winner.name} v${round + 1}`, rewrite.prompt_text, cases, winner.attacks);
  rounds.push({ round, before: winner.score, after: rescored.score });
  log(`Round ${round}: ${winner.score} -> ${rescored.score}`);
  if (rescored.score <= winner.score) break;
  winner = { ...rescored, attacks: winner.attacks };
}

phase("Report");
const ready = winner.failed_cases.length === 0 && winner.breaks.length === 0;
const boardLines = board.map((entry) => `| ${entry.name} | ${entry.pass_rate}% | ${entry.breaks.length} | ${entry.score} |`);
const caseLines = cases.map((one) => `| ${one.id} | ${one.kind} | ${winner.failed_cases.some((f) => f.id === one.id) ? "fail" : "pass"} |`);
const report = [
  `# Prompt tournament report`, "", `Goal: ${goal}`, "", "| Draft | Pass rate | Breaks | Score |", "|---|---|---|---|", ...boardLines, "",
  `Winner: ${winner.name}, final score ${winner.score}`, "", "| Case | Kind | Result |", "|---|---|---|", ...caseLines, "",
  `Attacks still working: ${winner.breaks.length}`,
].join("\n");
const summary = `فاز أسلوب ${winner.name} بدرجة ${winner.score}، ونجح في ${winner.pass_rate}% من ${cases.length} حالة اختبار بعد ${rounds.length} جولة تحسين. ${ready ? "جاهز للاستخدام." : "باقي ملاحظات تحتاج قرارك."}`;
log(summary);
return {
  verdict: ready ? "ship" : "ship after fixes",
  final_prompt: winner.prompt_text,
  scoreboard: board.map((entry) => ({ name: entry.name, pass_rate: entry.pass_rate, breaks: entry.breaks.length, score: entry.score })),
  improve_rounds: rounds,
  reply_language: replyLanguage,
  files: [
    { path: `${outputDir}/final-prompt.md`, content: winner.prompt_text },
    { path: `${outputDir}/test-report.md`, content: report },
  ],
  summary_ar: summary,
};
