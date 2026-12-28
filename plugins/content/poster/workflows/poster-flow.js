export const meta = {
  name: "poster-flow",
  description:
    "Make one poster from a brief: theme lock, three concepts, copy, build, print check and independent review",
  phases: [
    { title: "0. Deep Think & Theme Lock (poster-art-director)" },
    { title: "1. Competing Visual Directions" },
    { title: "2. Word-Budgeted Arabic/English Copy" },
    { title: "3. Build, Print Check & Theme Audit" },
    { title: "4. Independent Visual & Print Review" },
  ],
};

const input = typeof args === "string" ? { brief_path: args } : args || {};

if (!input.brief_path) throw new Error("Missing input: brief_path");
if (!input.mood_path) throw new Error("Missing input: mood_path. Run poster:poster-mood with him first.");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const briefPath = input.brief_path;
const outputDir = input.output_dir ?? "poster-output";
const brandSource = input.brand_source ?? "";
const sizes = input.sizes ?? ["A3", "instagram-4x5"];
phase("0. Deep Think & Theme Lock (poster-art-director)");
const themeRes = await ask(
  `Read brief at ${briefPath} and the agreed mood card ${input.mood_path}: the feeling and the scene are decided, do not change them. Execute poster-deep-think + poster-theme-studio (brand_source='${brandSource || "none"}'). Lock theme-lock.json and thinking-dossier.md inside ${outputDir} via poster_theme_lock.`,
  {
    label: "Art Director",
    agentType: "poster:poster-art-director",
    schema: {
      type: "object",
      properties: {
        idea_core: { type: "string" },
        visual_metaphor: { type: "string" },
        layout: { type: "string" },
        theme_lock_path: { type: "string" },
      },
      required: ["idea_core", "visual_metaphor", "layout", "theme_lock_path"],
    },
  },
);
phase("1. Competing Visual Directions");
const directions = [
  {
    name: "split-metaphor",
    hint: "Asymmetric hero image/metaphor block paired with sharp typographic offer column (split preset).",
  },
  {
    name: "spotlight-launch",
    hint: "Centered glowing focal statement framed over structured details card (spotlight preset).",
  },
  {
    name: "editorial-grid",
    hint: "Calm Swiss/editorial structure, generous whitespace, strict alignment (editorial preset).",
  },
];
const concepts = (
  await parallel(
    directions.map(
      (d) => () =>
        ask(
          `Read brief at ${briefPath} and locked theme ${themeRes.theme_lock_path} (metaphor: ${themeRes.visual_metaphor}). Propose a poster concept using preset '${d.name}': ${d.hint} Keep all facts verbatim.`,
          {
            label: `Concept: ${d.name}`,
            schema: {
              type: "object",
              properties: {
                headline: { type: "string" },
                subhead: { type: "string" },
                layout_notes: { type: "string" },
              },
              required: ["headline", "subhead", "layout_notes"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("2. Word-Budgeted Arabic/English Copy");
const copyRes = await ask(
  `Select the sharpest concept from ${JSON.stringify(concepts)} against ${briefPath} and metaphor '${themeRes.visual_metaphor}', craft tight copy (headline 3-7 words, subhead <=14, details <=35, cta <=6), and verify via poster_word_budget_check.`,
  {
    label: "Poster Copywriter",
    agentType: "poster:poster-copywriter",
    schema: {
      type: "object",
      properties: {
        headline: { type: "string" },
        subhead: { type: "string" },
        cta: { type: "string" },
        copy_md_path: { type: "string" },
      },
      required: ["headline", "subhead", "cta", "copy_md_path"],
    },
  },
);
phase("3. Build, Print Check & Theme Audit");
const buildRes = await ask(
  `Using brief ${briefPath}, locked theme ${themeRes.theme_lock_path}, and approved copy ${JSON.stringify(copyRes)}, build poster HTML/preview in ${outputDir} for sizes ${JSON.stringify(sizes)} with --theme-lock, check contrast via poster_contrast_check (>= 5.5:1 for Arabic print), and run poster_check.py + poster_theme_audit.`,
  {
    label: "Poster Builder",
    agentType: "poster:poster-builder",
    schema: {
      type: "object",
      properties: {
        preview_png: { type: "string" },
        check_report: { type: "string" },
        passed_auto_checks: { type: "boolean" },
        theme_audit_passed: { type: "boolean" },
      },
      required: ["preview_png", "check_report", "passed_auto_checks", "theme_audit_passed"],
    },
  },
);
phase("4. Independent Visual & Print Review");
const reviewRes = await ask(
  `Independently inspect preview ${buildRes.preview_png}, check report ${buildRes.check_report}, and brief ${briefPath}. Return 3-second read, scores, max 5 fixes, literal Verdict: ship or Verdict: fix, and <=5 crisp Arabic lines.`,
  {
    label: "Poster Reviewer",
    agentType: "poster:poster-reviewer",
    schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        three_second_read: { type: "string" },
        fixes: { type: "array", items: { type: "string" } },
        arabic_summary: { type: "string" },
      },
      required: ["verdict", "three_second_read", "fixes", "arabic_summary"],
    },
  },
);
log(reviewRes.arabic_summary);
return { copy: copyRes, build: buildRes, review: reviewRes };
