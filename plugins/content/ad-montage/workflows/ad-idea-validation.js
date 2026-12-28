export const meta = {
  name: "ad-idea-validation",
  description:
    "Research a video ad idea, verify the sources, then score it out of 50 with two pre-mortems and three blind judges",
  phases: [
    { title: "0. Deep Creative Thinking & Silent-3s Visual Metaphor" },
    { title: "1. Parallel 4-Angle Ad & Buyer Complaint Intel" },
    { title: "2. Independent Source Verification" },
    { title: "3. 2 Pre-Mortems + 3 Blind Judges (/50)" },
    { title: "4. Arabic Verdict & Cheapest 6-Second Hook Test" },
  ],
};

const input = typeof args === "string" ? { idea_card: args } : args || {};

if (!input.idea_card) throw new Error("Missing input: idea_card");

const files = [];

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const ideaCard = input.idea_card;
const product = input.product ?? ideaCard.slice(0, 120);
const outDir = input.output_dir ?? "projects/current";
phase("0. Deep Creative Thinking & Silent-3s Visual Metaphor");
const dossier = await ask(
  `Deconstruct '${product}' using 5 Whys, 6 Creative Lenses, and the Silent-3s Visual Proof Test from idea card:
${ideaCard}
Write sharpest concrete visual_metaphor, cut energy mood, and 3 banned ad clichés into ${outDir}/thinking-dossier.md.`,
  {
    label: "Creative Director: Deep Think",
    agentType: "ad-montage:ad-creative-director",
    schema: {
      type: "object",
      properties: {
        visual_metaphor: { type: "string" },
        energy: { type: "string" },
        banned_cliches: { type: "array", items: { type: "string" } },
      },
      required: ["visual_metaphor", "energy", "banned_cliches"],
    },
  },
);
files.push({
  path: `${outDir}/thinking-dossier.md`,
  content: `# Thinking Dossier: ${product}

- Silent-3s Visual Metaphor: ${dossier.visual_metaphor}
- Energy: ${dossier.energy}
- Banned Cliches: ${dossier.banned_cliches.join(", ")}
`,
});
const angles = [
  [
    "ksa-competitor-ads",
    "Competing Saudi/Gulf short-form ads on TikTok, Snapchat, and Reels (via google_ksa_ad_trends).",
  ],
  ["global-winning-formats", "Global high-converting short-form ad structures in this niche."],
  [
    "real-buyer-complaints",
    "Real buyer complaints on App Store, Google Play, Reddit, and X (via google_buyer_complaints) to use as 3-second hooks.",
  ],
  ["ad-fatigue-cliches", "Overused ad hooks and cliches Saudi audiences scroll past immediately."],
];
phase("1. Parallel 4-Angle Ad & Buyer Complaint Intel");
const rawIntel = (
  await parallel(
    angles.map(
      (a) => () =>
        ask(
          `Product/Offer: ${product}
Idea card:
${ideaCard}
Assigned angle: ${a[0]} — ${a[1]}
Use google-search MCP tools (or WebSearch fallback). Cite real URLs only or say 'ما لقيت'.`,
          {
            label: `Ad Intel: ${a[0]}`,
            agentType: "ad-montage:ad-idea-strategist",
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
phase("2. Independent Source Verification");
const verified = (
  await parallel(
    rawIntel.map(
      (r) => () =>
        ask(
          `Independently verify every cited competitor ad or buyer complaint in '${r.angle}': ${JSON.stringify(r)}. Drop any claim without a real supporting source.`,
          {
            label: `Verify: ${r.angle}`,
            agentType: "ad-montage:ad-concept-judge",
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
const verifiedJson = JSON.stringify(verified);
files.push({ path: `${outDir}/market-intel.json`, content: verifiedJson });
phase("3. 2 Pre-Mortems + 3 Blind Judges (/50)");
const jobs = [
  [
    "premortem-scroll",
    "Pre-Mortem (viewer lens): assume viewers scrolled away at 1.8s. Rank top 5 failure causes.",
  ],
  [
    "premortem-roas",
    "Pre-Mortem (ad-spend lens): assume ad burned budget with zero conversions. Rank top 5 causes.",
  ],
  [
    "judge-1",
    "Blind Judge: score hook_stop, pain_proof, ksa_cultural_fit, production_feasibility, cta_conversion each /10 with 1-line evidence.",
  ],
  [
    "judge-2",
    "Blind Judge: score hook_stop, pain_proof, ksa_cultural_fit, production_feasibility, cta_conversion each /10 with 1-line evidence.",
  ],
  [
    "judge-3",
    "Blind Judge: score hook_stop, pain_proof, ksa_cultural_fit, production_feasibility, cta_conversion each /10 with 1-line evidence.",
  ],
];
const judgeOutputs = (
  await parallel(
    jobs.map(
      (j) => () =>
        ask(
          `Role: ${j[1]}
Idea card:
${ideaCard}
Verified market intel:
${verifiedJson}`,
          {
            label: j[0],
            agentType: "ad-montage:ad-concept-judge",
            schema: {
              type: "object",
              properties: {
                role: { type: "string" },
                analysis: { type: "string" },
                scores: { type: "object" },
                total_out_of_50: { type: "number" },
              },
              required: ["role", "analysis", "scores", "total_out_of_50"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("4. Arabic Verdict & Cheapest 6-Second Hook Test");
const final = await ask(
  `Synthesize verified market intel and 3 blind judge scores into an Arabic stress-test report (ranked failure causes, median scores/50, spread >= 4 disagreements, produce/adjust/drop verdict, top 3 buyer-complaint hooks, and 1 cheapest 6-second organic hook test):
${JSON.stringify(judgeOutputs)}`,
  {
    label: "Ad Stress Test Verdict",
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
files.push({ path: `${outDir}/stress-test-report.md`, content: final.arabic_report_md.trim() + "\n" });
log(
  `Ad Concept Verdict: ${final.verdict} (${final.median_score}/50) -> ${`${outDir}/stress-test-report.md`}`,
);
return {
  verdict: final.verdict,
  median_score: final.median_score,
  report_path: `${outDir}/stress-test-report.md`,
  files,
};
