export const meta = {
  name: "research-flow-claim-court",
  description: "Plan the angles blind, sweep the web, GitHub and public posts per angle, put every claim before a court of three verifiers, settle conflicts, then write a cited report and check it until it holds",
  phases: [{ title: "Angles" }, { title: "Sweeps" }, { title: "Claim court" }, { title: "Conflicts" }, { title: "Report" }],
};

const input = typeof args === "string" ? { question: args } : args || {};
if (!input.question) throw new Error("Missing input: question");
const slug = input.slug || "research";
const angleCount = { quick: 3, standard: 4, deep: 5 }[input.depth || "standard"] || 4;
const about = [`Question: ${input.question}`, `Decision it feeds: ${input.decision || "(not given)"}`, `Allowed channels: ${input.channels || "web, github, social"}`, `Today: ${input.today || "use the current date"}`].join("\n");

const text = { type: "string" };
const textList = { type: "array", items: text };
const angle = { type: "object", properties: { name: text, channel: { type: "string", enum: ["web", "github", "social"] }, queries: textList }, required: ["name", "channel", "queries"] };
const anglesShape = { type: "object", properties: { angles: { type: "array", items: angle } }, required: ["angles"] };
const claim = { type: "object", properties: { claim: text, link: text, page_date: text, read: text, tier: { type: "string", enum: ["1", "2", "3", "4"] } }, required: ["claim", "link", "page_date", "read", "tier"] };
const sweepShape = { type: "object", properties: { claims: { type: "array", items: claim }, gaps: textList }, required: ["claims", "gaps"] };
const result = { type: "string", enum: ["supported", "partly", "not supported", "unreachable"] };
const pair = { type: "object", properties: { first: { type: "integer" }, second: { type: "integer" }, why: text }, required: ["first", "second", "why"] };
const ballotShape = {
  type: "object",
  properties: { checks: { type: "array", items: { type: "object", properties: { number: { type: "integer" }, result, reason: text }, required: ["number", "result", "reason"] } }, conflicts: { type: "array", items: pair } },
  required: ["checks", "conflicts"],
};
const rulingShape = { type: "object", properties: { use: { type: "string", enum: ["first", "second", "both", "neither"] }, why: text, original_link: text }, required: ["use", "why", "original_link"] };
const reportShape = { type: "object", properties: { report_md: text }, required: ["report_md"] };
const auditShape = { type: "object", properties: { problems: textList }, required: ["problems"] };

phase("Angles");
const lenses = [
  "the expected answer: what must be true for it, and where that would show",
  "the skeptic: where evidence against the expected answer would be found",
  "the practitioner: what code on GitHub and what people say in public posts would show",
];
const plans = (
  await parallel(
    lenses.map((lens) => () =>
      agent(`Propose 3 to 5 independent research angles from this lens only: ${lens}. Each angle has one channel and two or three short queries in different words.\n\n${about}`, { label: `Plan: ${lens.split(":")[0]}`, phase: "Angles", schema: anglesShape }),
    ),
  )
).filter(Boolean);
if (!plans.length) throw new Error("no angle plan came back");
const merged = await agent(`Merge these blind plans into ${angleCount} angles that do not overlap. Keep at least one angle that looks for evidence against the expected answer, and use only the allowed channels.\nPlans: ${JSON.stringify(plans)}\n\n${about}`, { label: "Merge angles", phase: "Angles", schema: anglesShape });
if (!merged || !merged.angles.length) throw new Error("the merged plan has no angles");
const angles = merged.angles.slice(0, angleCount);
log(`${angles.length} angles: ${angles.map((one) => `${one.name} (${one.channel})`).join(", ")}`);

phase("Sweeps");
function sweepAngle(one) {
  return agent(`Your angle: ${one.name}\nChannel: ${one.channel}\nQueries: ${one.queries.join(" | ")}\nReturn at most 8 claims, only from pages you opened, each with the date you read it as YYYY-MM-DD.\n\n${about}`, {
    label: `Sweep: ${one.name}`,
    phase: "Sweeps",
    agentType: "research-flow:angle-researcher",
    schema: sweepShape,
  }).then((found) => found && { angle: one.name, ...found });
}
const swept = (await pipeline(angles, sweepAngle)).filter(Boolean);
if (!swept.length) throw new Error("no sweep came back");
const claims = swept.flatMap((one) => one.claims.map((row) => ({ ...row, angle: one.angle })));
const gaps = swept.flatMap((one) => one.gaps);
log(`${claims.length} claims from ${swept.length} of ${angles.length} angles`);
if (!claims.length) return { verdict: "no claims", report_md: "", claims: [], gaps, files: [], arabic_summary: "ما لقينا ولا ادعاء من صفحة مفتوحة، الأسئلة تحتاج صياغة ثانية." };

phase("Claim court");
const docket = claims.map((row, index) => ({ number: index + 1, claim: row.claim, link: row.link, tier: row.tier }));
const judges = [
  "Open each link and say if the page carries the same fact, figure and date.",
  "Judge each source's tier and independence: a copy of another source or a lone tier 4 post does not support a fact.",
  "Search once per important claim for a stronger or contradicting source, and say what it shows.",
];
const ballots = (
  await parallel(
    judges.map((task, index) => () =>
      agent(`${task} You did not do the research and you never see the notes. Answer every number, and list pairs of claims that contradict each other.\n${JSON.stringify(docket)}`, { label: `Verifier ${index + 1}`, phase: "Claim court", agentType: "research-flow:claim-verifier", schema: ballotShape }),
    ),
  )
).filter(Boolean);
if (!ballots.length) throw new Error("no verifier answered, so no claim was checked");
function supportVotes(number) {
  return ballots.filter((ballot) => ballot.checks.some((check) => check.number === number && (check.result === "supported" || check.result === "partly"))).length;
}
const kept = docket.filter((row) => supportVotes(row.number) * 2 > ballots.length).map((row) => ({ ...claims[row.number - 1], number: row.number, votes: supportVotes(row.number) }));
const dropped = docket.filter((row) => !kept.some((one) => one.number === row.number)).map((row) => `${row.claim} (${row.link})`);
log(`${kept.length} claims kept, ${dropped.length} dropped by majority vote of ${ballots.length}`);
if (!kept.length) return { verdict: "nothing survived", report_md: "", claims: [], dropped, gaps, files: [], arabic_summary: "ولا ادعاء صمد قدام المحققين، البحث يحتاج مصادر أقوى." };

phase("Conflicts");
const keptNumbers = kept.map((row) => row.number);
const conflicts = [];
for (const conflict of ballots.flatMap((ballot) => ballot.conflicts)) {
  const both = keptNumbers.includes(conflict.first) && keptNumbers.includes(conflict.second);
  const seen = conflicts.some((one) => (one.first === conflict.first && one.second === conflict.second) || (one.first === conflict.second && one.second === conflict.first));
  if (both && !seen) conflicts.push(conflict);
}
function settleConflict(conflict) {
  const first = kept.find((row) => row.number === conflict.first);
  const second = kept.find((row) => row.number === conflict.second);
  return agent(`Two sources disagree. Follow both back to the original study, filing or announcement, compare definitions, dates and samples, and say which the report should use.\nFirst: ${first.claim} (${first.link}, ${first.page_date})\nSecond: ${second.claim} (${second.link}, ${second.page_date})\nWhy they clash: ${conflict.why}`, {
    label: `Conflict ${conflict.first} vs ${conflict.second}`,
    phase: "Conflicts",
    agentType: "research-flow:claim-verifier",
    schema: rulingShape,
  }).then((ruling) => ruling && { ...conflict, ...ruling });
}
const rulings = conflicts.length ? (await pipeline(conflicts, settleConflict)).filter(Boolean) : [];
log(`${conflicts.length} conflicts, ${rulings.length} settled`);

phase("Report");
const language = input.language || "the language of the question";
let report = await agent(`Write the report in ${language}. The answer comes in the first two lines. Use only the kept claims, with the link after each. Follow the rulings where sources disagree and show both sides when the ruling is "both". End with what is still unknown.\nKept: ${JSON.stringify(kept)}\nRulings: ${JSON.stringify(rulings)}\nGaps: ${JSON.stringify(gaps)}\n\n${about}`, { label: "Write report", phase: "Report", schema: reportShape });
if (!report) throw new Error("the report writer returned nothing");
let lastCount = Infinity;
let problems = [];
let rounds = 0;
for (let round = 1; round <= 3; round += 1) {
  rounds = round;
  const audit = await agent(`List every sentence of this report that states a fact with no link, cites a link that is not in the kept list, or says more than its claim. Answer with an empty list when it holds.\nKept: ${JSON.stringify(kept.map((row) => ({ claim: row.claim, link: row.link })))}\nReport:\n${report.report_md}`, { label: `Audit ${round}`, phase: "Report", agentType: "research-flow:claim-verifier", schema: auditShape });
  if (!audit) break;
  problems = audit.problems;
  log(`round ${round}: ${problems.length} problems`);
  if (!problems.length || problems.length >= lastCount || round === 3) break;
  lastCount = problems.length;
  const fixed = await agent(`Fix only these problems. Remove a sentence you cannot support from the kept list.\nProblems: ${JSON.stringify(problems)}\nKept: ${JSON.stringify(kept)}\nReport:\n${report.report_md}`, { label: `Fix ${round}`, phase: "Report", schema: reportShape });
  if (!fixed) break;
  report = fixed;
}

function confidenceOf(row) {
  if (row.tier === "4") return "Low";
  if (row.tier === "1" || row.votes === ballots.length) return "High";
  return "Medium";
}
const ledgerRows = kept.map((row) => `| ${row.claim.replace(/\|/g, "/")} | ${row.link} | ${row.tier} | ${row.read} | fetched page, ${row.votes} of ${ballots.length} verifiers | ${confidenceOf(row)} |`);
const ledger = ["| Claim | Source | Tier | Date read | How read | Confidence |", "|---|---|---|---|---|---|", ...ledgerRows].join("\n");
return {
  verdict: problems.length ? "report with gaps" : "ship",
  report_md: report.report_md,
  claims: kept,
  dropped,
  conflicts: rulings,
  gaps,
  rounds,
  open_problems: problems,
  files: [
    { path: `research/${slug}/report.md`, content: `${report.report_md.trim()}\n` },
    { path: `research/${slug}/sources.md`, content: `${ledger}\n` },
  ],
  arabic_summary: `${angles.length} زوايا، ${claims.length} ادعاء، صمد منها ${kept.length} قدام ${ballots.length} محققين. ${rulings.length} تعارض انحسم. التقرير انفحص ${rounds} مرات وبقي فيه ${problems.length} ملاحظة.`,
};
