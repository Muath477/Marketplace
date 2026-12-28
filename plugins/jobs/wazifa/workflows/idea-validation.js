export const meta = {
  name: "idea-validation",
  description:
    "Research an idea from six angles, verify every source, then score it out of 50 with independent judges",
  phases: [
    { title: "1. Parallel 6-Angle Market Research" },
    { title: "2. Parallel Independent Source Verification" },
    { title: "3. Parallel Independent Stress Test (2 Pre-Mortems + 3 Blind Judges)" },
    { title: "4. Arabic Verdict & 7-Day Cheapest Experiment" },
  ],
};

const input = typeof args === "string" ? { idea_card: args } : args || {};

if (!input.idea_card) throw new Error("Missing input: idea_card");

if (!input.research_prompt) throw new Error("Missing input: research_prompt");

const files = [];

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const ideaCard = input.idea_card;
const researchPrompt = input.research_prompt;
const outDir = input.output_dir ?? "ideas/current";
const angles = [
  ["local", "Direct competitors in Saudi Arabia and the Gulf (search Arabic + English)."],
  ["global", "Worldwide direct competitors."],
  ["indirect", "How people solve this today: Excel, WhatsApp, manual staff, or nothing."],
  ["open", "Open-source GitHub repos and Product Hunt launches."],
  ["complaints", "Real user complaints on App Store, Google Play, Reddit, X — main source of gaps."],
  ["signals", "Pricing, funding, shut-down competitors, distribution moats, Saudi/MENA compliance/payments."],
];
phase("1. Parallel 6-Angle Market Research");
const rawAngles = (
  await parallel(
    angles.map(
      (a) => () =>
        ask(
          `Idea card:
${ideaCard}

Research prompt:
${researchPrompt}

Assigned angle: ${a[0]} — ${a[1]}. Every competitor/number needs a real source URL or say 'ما لقيت'.`,
          {
            label: `Research: ${a[0]}`,
            agentType: "wazifa:market-researcher",
            schema: {
              type: "object",
              properties: {
                angle: { type: "string" },
                items: { type: "array", items: { type: "string" } },
                sources: { type: "array", items: { type: "string" } },
              },
              required: ["angle", "items", "sources"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("2. Parallel Independent Source Verification");
const verifiedAngles = (
  await parallel(
    rawAngles.map(
      (r) => () =>
        ask(
          `Independently verify every product, price, statistic, and complaint in angle '${r.angle}': ${JSON.stringify(r)}. Drop any claim without a working supporting source.`,
          {
            label: `Verify: ${r.angle}`,
            agentType: "wazifa:idea-source-checker",
            schema: {
              type: "object",
              properties: {
                angle: { type: "string" },
                verified_items: { type: "array", items: { type: "string" } },
                removed_count: { type: "integer" },
              },
              required: ["angle", "verified_items", "removed_count"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
const verifiedJson = JSON.stringify(verifiedAngles);
files.push({ path: `${outDir}/verified_market.json`, content: verifiedJson });
phase("3. Parallel Independent Stress Test (2 Pre-Mortems + 3 Blind Judges)");
const judgeJobs = [
  [
    "premortem-user",
    "Pre-Mortem Analyst (user lens): assume 6 months later users ignored/churned. Top 5 failure reasons ranked.",
  ],
  [
    "premortem-builder",
    "Pre-Mortem Analyst (builder lens): assume 6 months later build/distribution/compliance failed. Top 5 failure reasons ranked.",
  ],
  [
    "judge-1",
    "Blind Scoring Judge: score Pain, Market, Edge, Feasibility, Value each /10 with 1-line evidence.",
  ],
  [
    "judge-2",
    "Blind Scoring Judge: score Pain, Market, Edge, Feasibility, Value each /10 with 1-line evidence.",
  ],
  [
    "judge-3",
    "Blind Scoring Judge: score Pain, Market, Edge, Feasibility, Value each /10 with 1-line evidence.",
  ],
];
const judgeOutputs = (
  await parallel(
    judgeJobs.map(
      (j) => () =>
        ask(
          `Role: ${j[1]}
Idea card:
${ideaCard}
Verified market evidence:
${verifiedJson}`,
          {
            label: j[0],
            agentType: "wazifa:idea-judge",
            schema: {
              type: "object",
              properties: {
                role: { type: "string" },
                analysis: { type: "string" },
                total_out_of_50: { type: "number" },
              },
              required: ["role", "analysis", "total_out_of_50"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("4. Arabic Verdict & 7-Day Cheapest Experiment");
const final = await ask(
  `Synthesize verified market research and independent judge scores into final Arabic report (comparison table, gaps, median scores/50, build/adjust/drop verdict, and tightest 7-day experiment): ${JSON.stringify(judgeOutputs)}`,
  {
    label: "Verdict Synthesizer",
    schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        median_score: { type: "number" },
        arabic_report_md: { type: "string" },
      },
      required: ["verdict", "median_score", "arabic_report_md"],
    },
  },
);
files.push({ path: `${outDir}/stress_test_report.md`, content: final.arabic_report_md });
log(
  `Idea Validation Verdict: ${final.verdict} (${final.median_score}/50) -> ${`${outDir}/stress_test_report.md`}`,
);
return {
  verdict: final.verdict,
  median_score: final.median_score,
  report_path: `${outDir}/stress_test_report.md`,
  files,
};
