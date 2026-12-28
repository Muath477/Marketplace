export const meta = {
  name: "poster-theme-design",
  description: "Find the visual idea behind a poster, lock its theme, then build and review it",
  phases: [
    { title: "1. Deep Creative Thinking & Visual Metaphor" },
    { title: "2. Theme Extraction / Idea-Born Synthesis & Lock" },
    { title: "3. Theme-Locked Concept Options & Build" },
    { title: "4. Independent Theme & Print Review" },
  ],
};

const input = typeof args === "string" ? { brief_or_topic: args } : args || {};

if (!input.brief_or_topic) throw new Error("Missing input: brief_or_topic");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const briefOrTopic = input.brief_or_topic;
const outputDir = input.output_dir ?? "poster-theme-output";
const brandSource = input.brand_source ?? "";
const sizes = input.sizes ?? ["A3", "instagram-4x5"];
phase("1. Deep Creative Thinking & Visual Metaphor");
const thinkRes = await ask(
  `Execute poster-deep-think for: ${briefOrTopic}.
Write thinking-dossier.md inside ${outputDir} containing:
1) 5-Whys core human desire/objection
2) Best creative lens & sharpest concrete visual_metaphor (zero stock cliches)
3) Recommended polarity, mood, and banned cliches list.`,
  {
    label: "Art Director: Deep Think",
    agentType: "poster:poster-art-director",
    schema: {
      type: "object",
      properties: {
        idea_core: { type: "string" },
        visual_metaphor: { type: "string" },
        mood: { type: "string" },
        dossier_path: { type: "string" },
      },
      required: ["idea_core", "visual_metaphor", "mood", "dossier_path"],
    },
  },
);
phase("2. Theme Extraction / Idea-Born Synthesis & Lock");
const themeRes = await ask(
  `Execute poster-theme-studio inside ${outputDir} using thinking dossier ${thinkRes.dossier_path}.
Brand source (if any): ${brandSource || "(none — use idea-born mode)"}.
1) If brand_source exists, run poster_theme_extract first.
2) Pair mood '${thinkRes.mood}' and metaphor '${thinkRes.visual_metaphor}' with matching colors, Arabic fonts, pattern, and layout (bold/editorial/event/split/spotlight).
3) Lock theme via poster_theme_lock (enforce >= 5.5:1 Arabic print margin where possible) and author custom.css if beneficial.`,
  {
    label: "Art Director: Theme Lock",
    agentType: "poster:poster-art-director",
    schema: {
      type: "object",
      properties: {
        mode: { type: "string" },
        theme_lock_path: { type: "string" },
        layout: { type: "string" },
        rationale: { type: "string" },
      },
      required: ["mode", "theme_lock_path", "layout", "rationale"],
    },
  },
);
phase("3. Theme-Locked Concept Options & Build");
const concepts = (
  await parallel(
    ["metaphor-hero", "proof-structured", "type-statement"].map(
      (angle) => () =>
        ask(
          `Using theme lock ${themeRes.theme_lock_path} and dossier ${thinkRes.dossier_path}, propose a sharp Arabic/bilingual poster concept angle '${angle}' with headline (3-7 words), subhead, and CTA.`,
          {
            label: `Concept: ${angle}`,
            agentType: "poster:poster-copywriter",
            schema: {
              type: "object",
              properties: {
                headline: { type: "string" },
                subhead: { type: "string" },
                cta: { type: "string" },
              },
              required: ["headline", "subhead", "cta"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
const buildRes = await ask(
  `Select the strongest concept from ${JSON.stringify(concepts)} against ${thinkRes.dossier_path}.
Build ${outputDir}/poster.html with poster_build.py build poster.json --theme-lock ${themeRes.theme_lock_path} for sizes ${JSON.stringify(sizes)}.
Run poster_check.py AND poster_theme_audit, then export preview.png.`,
  {
    label: "Poster Builder",
    agentType: "poster:poster-builder",
    schema: {
      type: "object",
      properties: {
        preview_png: { type: "string" },
        check_report: { type: "string" },
        theme_audit_passed: { type: "boolean" },
      },
      required: ["preview_png", "check_report", "theme_audit_passed"],
    },
  },
);
phase("4. Independent Theme & Print Review");
const reviewRes = await ask(
  `Inspect ${buildRes.preview_png}, ${buildRes.check_report}, ${themeRes.theme_lock_path}, and ${thinkRes.dossier_path}. Score 3-second read, idea-to-visual coherence, and contrast. Return literal Verdict: ship or Verdict: fix plus <=5 crisp Saudi Arabic lines.`,
  {
    label: "Independent Reviewer",
    agentType: "poster:poster-reviewer",
    schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        fixes: { type: "array", items: { type: "string" } },
        arabic_summary: { type: "string" },
      },
      required: ["verdict", "fixes", "arabic_summary"],
    },
  },
);
log(reviewRes.arabic_summary);
return { thinking: thinkRes, theme: themeRes, build: buildRes, review: reviewRes };
