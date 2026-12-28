export const meta = {
  name: "poster-idea-validation",
  description:
    "Research a poster idea, verify the sources, then score it out of 50 with two pre-mortems and three blind judges",
  phases: [
    { title: "0. Deep Creative Thinking & Visual Metaphor" },
    { title: "1. Parallel 4-Angle Poster & Campaign Intel" },
    { title: "2. Independent Source Verification" },
    { title: "3. 2 Pre-Mortems + 3 Blind Judges (/50)" },
    { title: "4. Arabic Verdict & Cheapest Pre-Print Test" },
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
const topic = input.topic ?? ideaCard.slice(0, 120);
const outDir = input.output_dir ?? "posters/current";
phase("0. Deep Creative Thinking & Visual Metaphor");
const dossier = await ask(
  `Deconstruct '${topic}' using 5 Whys and 6 Creative Lenses from idea card:
${ideaCard}
Write sharpest concrete visual_metaphor, recommended mood/polarity, and banned clichés into ${outDir}/thinking-dossier.md.`,
  {
    label: "Art Director: Deep Think",
    agentType: "poster:poster-art-director",
    schema: {
      type: "object",
      properties: {
        visual_metaphor: { type: "string" },
        mood: { type: "string" },
        banned_cliches: { type: "array", items: { type: "string" } },
      },
      required: ["visual_metaphor", "mood", "banned_cliches"],
    },
  },
);
files.push({
  path: `${outDir}/thinking-dossier.md`,
  content: `# Thinking Dossier: ${topic}

- Visual Metaphor: ${dossier.visual_metaphor}
- Mood: ${dossier.mood}
- Banned Cliches: ${dossier.banned_cliches.join(", ")}
`,
});
const angles = [
  [
    "saudi-local",
    "Competing Saudi/Gulf event, product, or campaign posters (Arabic + English via google_competitor_campaigns).",
  ],
  [
    "global-visual",
    "Global typographic & editorial poster references (via google_poster_inspiration across galleries).",
  ],
  [
    "audience-complaints",
    "Why viewers ignore or misunderstand similar posters (clutter, hidden dates, vague CTAs, unreadable Arabic).",
  ],
  ["visual-cliches", "Overused visual cliches in this category that we must refuse deliberately."],
];
phase("1. Parallel 4-Angle Poster & Campaign Intel");
const rawIntel = (
  await parallel(
    angles.map(
      (a) => () =>
        ask(
          `Topic: ${topic}
Idea card:
${ideaCard}
Assigned angle: ${a[0]} — ${a[1]}
Use google-search MCP tools (or WebSearch fallback). Every item needs a real URL or say 'ما لقيت'.`,
          {
            label: `Intel: ${a[0]}`,
            agentType: "poster:poster-idea-strategist",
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
          `Verify every cited campaign/reference in angle '${r.angle}': ${JSON.stringify(r)}. Drop any claim without a real supporting source.`,
          {
            label: `Verify: ${r.angle}`,
            agentType: "poster:poster-concept-judge",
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
    "premortem-passerby",
    "Pre-Mortem (passerby lens): assume nobody stopped or scanned the QR. Rank top 5 causes.",
  ],
  ["premortem-print", "Pre-Mortem (print/offer lens): assume conversion/print failed. Rank top 5 causes."],
  [
    "judge-1",
    "Blind Judge: score stop_power, offer_clarity, visual_edge, audience_fit, action_conversion each /10 with 1-line evidence.",
  ],
  [
    "judge-2",
    "Blind Judge: score stop_power, offer_clarity, visual_edge, audience_fit, action_conversion each /10 with 1-line evidence.",
  ],
  [
    "judge-3",
    "Blind Judge: score stop_power, offer_clarity, visual_edge, audience_fit, action_conversion each /10 with 1-line evidence.",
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
            agentType: "poster:poster-concept-judge",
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
phase("4. Arabic Verdict & Cheapest Pre-Print Test");
const final = await ask(
  `Synthesize verified market intel and 3 blind judge scores into an Arabic stress-test report (ranked failures, median scores/50, spread >= 4 disagreements, build/adjust/drop verdict, and 1 cheapest 24-48h pre-print headline test):
${JSON.stringify(judgeOutputs)}`,
  {
    label: "Stress Test Verdict",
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
  `Poster Idea Verdict: ${final.verdict} (${final.median_score}/50) -> ${`${outDir}/stress-test-report.md`}`,
);
return {
  verdict: final.verdict,
  median_score: final.median_score,
  report_path: `${outDir}/stress-test-report.md`,
  files,
};
