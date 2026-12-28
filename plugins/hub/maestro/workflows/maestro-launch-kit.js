export const meta = {
  name: "maestro-launch-kit",
  description: "Turn one product or idea into a full launch kit across fields, with one brief checked in every file",
  phases: [
    { title: "1. Lock the brief" },
    { title: "2. Idea stress test" },
    { title: "3. Message tournament" },
    { title: "4. Produce every deliverable" },
    { title: "5. Consistency court" },
    { title: "6. Fix until consistent" },
    { title: "7. Hand over" },
  ],
};

const input = typeof args === "string" ? { idea: args } : args || {};
if (!input.idea) throw new Error("Missing input: idea (the product or idea in a few sentences)");

const depth = input.depth ?? "standard";
const folder = input.output_folder ?? "maestro-out";
const language = input.language ?? "ar";
const deliverables = input.deliverables ?? ["idea-test", "landing-copy", "poster", "deck", "ad", "linkedin-post", "cv-line"];

const briefSchema = {
  type: "object",
  required: ["name", "one_liner", "audience", "facts", "missing"],
  properties: {
    name: { type: "string" },
    one_liner: { type: "string" },
    audience: { type: "string" },
    facts: { type: "object", additionalProperties: { type: "string" } },
    missing: { type: "array", items: { type: "string" } },
  },
};

const scoreSchema = {
  type: "object",
  required: ["score", "reason"],
  properties: { score: { type: "number" }, reason: { type: "string" } },
};

const messageSchema = {
  type: "object",
  required: ["angle", "one_liner", "proof_points", "action"],
  properties: {
    angle: { type: "string" },
    one_liner: { type: "string" },
    proof_points: { type: "array", items: { type: "string" } },
    action: { type: "string" },
  },
};

const fileSchema = {
  type: "object",
  required: ["deliverable", "path", "summary"],
  properties: { deliverable: { type: "string" }, path: { type: "string" }, summary: { type: "string" } },
};

const issuesSchema = {
  type: "object",
  required: ["issues"],
  properties: {
    issues: {
      type: "array",
      items: {
        type: "object",
        required: ["file", "quote", "problem", "severity"],
        properties: { file: { type: "string" }, quote: { type: "string" }, problem: { type: "string" }, severity: { type: "string" } },
      },
    },
  },
};

const verdictSchema = {
  type: "object",
  required: ["confirmed", "reason"],
  properties: { confirmed: { type: "boolean" }, reason: { type: "string" } },
};

phase("1. Lock the brief");
const brief = await agent(
  `Read this idea and lock a launch brief. Use only what is written; list anything a launch needs that is missing.
Idea: ${input.idea}
Known facts: ${JSON.stringify(input.facts ?? {})}
Then call the maestro_brief tool with action "save" and the brief, so every later step reads the same facts.`,
  { label: "Brief locker", agentType: "maestro:maestro-strategist", schema: briefSchema },
);
if (!brief) throw new Error("The brief could not be locked");
log(`Brief locked for ${brief.name}. Missing: ${brief.missing.length ? brief.missing.join(", ") : "nothing"}`);

phase("2. Idea stress test");
let ideaScore = 0;
if (depth !== "quick") {
  const lenses = ["Do real people in the audience want this now?", "Can a student build and ship it in weeks?", "Is it clearly different from what already exists?"];
  const scores = await parallel(lenses.map((lens) => () => agent(
    `Score this idea from 1 to 10 on one question only: ${lens}\nBrief: ${JSON.stringify(brief)}`,
    { label: `Judge: ${lens.slice(0, 30)}`, agentType: "maestro:maestro-judge", schema: scoreSchema },
  )));
  const valid = scores.filter(Boolean);
  ideaScore = valid.reduce((total, row) => total + row.score, 0) / Math.max(valid.length, 1);
  log(`Idea stress score: ${ideaScore.toFixed(1)} / 10`);
  if (ideaScore < 4) {
    return { verdict: "rethink", idea_score: ideaScore, reasons: valid.map((row) => row.reason), brief };
  }
}

phase("3. Message tournament");
const angles = ["problem-first", "outcome-first", "identity-first"];
const drafts = (await parallel(angles.map((angle) => () => agent(
  `Write the positioning from the ${angle} angle only. Language: ${language}.\nBrief: ${JSON.stringify(brief)}`,
  { label: `Strategist: ${angle}`, agentType: "maestro:maestro-strategist", schema: messageSchema },
)))).filter(Boolean);
if (!drafts.length) throw new Error("No positioning draft came back");

const ballots = await parallel(drafts.map((draft, index) => () => agent(
  `Score option ${index + 1} blind against the brief. Option: ${JSON.stringify({ one_liner: draft.one_liner, proof_points: draft.proof_points, action: draft.action })}\nBrief: ${JSON.stringify(brief)}`,
  { label: `Ballot ${index + 1}`, agentType: "maestro:maestro-judge", schema: scoreSchema },
)));
let winner = drafts[0];
let bestScore = -1;
for (let index = 0; index < drafts.length; index += 1) {
  const score = ballots[index]?.score ?? 0;
  if (score > bestScore) {
    bestScore = score;
    winner = drafts[index];
  }
}
log(`Winning message (${winner.angle}): ${winner.one_liner}`);

phase("4. Produce every deliverable");
const jobs = deliverables.map((name, index) => ({ name, file: `${folder}/${String(index + 1).padStart(2, "0")}-${name}.md` }));
const produced = (await pipeline(jobs, (job) => agent(
  `Produce the "${job.name}" deliverable. Call maestro_plan_route to learn which plugin fits it and use that plugin's skill if it is installed.
Save it as ${job.file}. Language: ${language}.
Brief (repeat every fact exactly): ${JSON.stringify(brief)}
Message: ${JSON.stringify(winner)}`,
  { label: `Producer: ${job.name}`, agentType: "maestro:maestro-producer", schema: fileSchema },
))).filter(Boolean);
log(`Produced ${produced.length} of ${deliverables.length} files`);

async function confirmedIssues() {
  const found = await agent(
    `Check every file in ${folder} against the brief. Call maestro_pack_check first, then read the files.\nBrief: ${JSON.stringify(brief)}`,
    { label: "Consistency auditor", agentType: "maestro:maestro-consistency-auditor", schema: issuesSchema },
  );
  const issues = found?.issues ?? [];
  if (depth === "quick") return issues.filter((issue) => issue.severity === "blocker");
  const kept = [];
  for (const issue of issues) {
    const votes = (await parallel([1, 2, 3].map((seat) => () => agent(
      `Try to refute this issue by reading ${issue.file}. Issue: ${JSON.stringify(issue)}\nBrief: ${JSON.stringify(brief)}`,
      { label: `Refuter ${seat}: ${issue.file}`, agentType: "maestro:maestro-judge", schema: verdictSchema },
    )))).filter(Boolean);
    const yes = votes.filter((vote) => vote.confirmed).length;
    if (yes * 2 > votes.length) kept.push(issue);
  }
  return kept;
}

phase("5. Consistency court");
let issues = await confirmedIssues();
log(`Confirmed issues: ${issues.length}`);

phase("6. Fix until consistent");
let rounds = 0;
while (issues.length && rounds < 3) {
  rounds += 1;
  const before = issues.length;
  const byFile = [...new Set(issues.map((issue) => issue.file))];
  await pipeline(byFile, (file) => agent(
    `Fix only these issues in ${file}, keeping everything else as it is. Repeat facts exactly as the brief writes them.
Issues: ${JSON.stringify(issues.filter((issue) => issue.file === file))}
Brief: ${JSON.stringify(brief)}`,
    { label: `Fixer: ${file}`, agentType: "maestro:maestro-producer", schema: fileSchema },
  ));
  issues = await confirmedIssues();
  log(`Round ${rounds}: ${before} -> ${issues.length} issues`);
  if (issues.length >= before) break;
}

phase("7. Hand over");
const summary = await agent(
  `Write a short handover in Arabic for Muath: what the kit holds (file by file, one line each), the winning message, the idea score if any, issues left, and the missing facts he must supply. No hype.
Files: ${JSON.stringify(produced)}
Issues left: ${JSON.stringify(issues)}
Missing facts: ${JSON.stringify(brief.missing)}`,
  { label: "Handover writer" },
);

return {
  verdict: issues.length ? "fix" : "ship",
  idea_score: ideaScore,
  message: winner,
  files: produced,
  issues_left: issues,
  missing_facts: brief.missing,
  summary,
};
