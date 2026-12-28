export const meta = {
  name: "ad-production-flow",
  description:
    "Produce a short video ad from a brief: theme lock, competing hooks, script, storyboard, assets, edit, captions and an independent audit",
  phases: [
    { title: "0. Deep Think & Visual/Motion Theme Lock (ad-creative-director)" },
    { title: "1. Competing 3-Second Hook Angles (hook-strategist)" },
    { title: "2. Paced Script & Theme-Locked Storyboard (ad-script-director + montage-crew-worker)" },
    { title: "3. Parallel Assets & Sound" },
    { title: "4. Edit, Locked Arabic Captions & Theme Audit" },
    { title: "5. Independent 8-Dimension Pre-Publish QA Gate" },
  ],
};

const input = typeof args === "string" ? { brief_path: args } : args || {};

if (!input.brief_path) throw new Error("Missing input: brief_path");
if (!input.mood_path) throw new Error("Missing input: mood_path. Run ad-montage:montage-mood with him first.");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

function requireAll(replies) {
  if (replies.some((reply) => !reply))
    throw new Error("An agent returned nothing. Run the workflow again to continue.");
  return replies;
}

const briefPath = input.brief_path;
const outputDir = input.output_dir ?? "ad-output";
const brandSource = input.brand_source ?? "";
const platforms = input.platforms ?? ["tiktok", "reels", "snapchat"];
const targetSeconds = Number(input.target_seconds ?? 15);
phase("0. Deep Think & Visual/Motion Theme Lock (ad-creative-director)");
const themeRes = await ask(
  `Read brief at ${briefPath} and the agreed mood card ${input.mood_path}: feeling, pace and scenario are decided, do not change them. Execute ad-deep-think + ad-theme-direction (brand_source='${brandSource || "none"}'). Write thinking-dossier.md, theme-lock.json, and visual-direction.md inside ${outputDir} via montage_theme_lock.`,
  {
    label: "Creative Director",
    agentType: "ad-montage:ad-creative-director",
    schema: {
      type: "object",
      properties: {
        idea_core: { type: "string" },
        visual_metaphor: { type: "string" },
        theme_lock_path: { type: "string" },
        visual_direction_path: { type: "string" },
      },
      required: ["idea_core", "visual_metaphor", "theme_lock_path", "visual_direction_path"],
    },
  },
);
phase("1. Competing 3-Second Hook Angles (hook-strategist)");
const angles = [
  {
    name: "pain-interrupt",
    focus: "Pattern-interrupt opening highlighting the sharpest pain point in <= 8 words (< 2.5s).",
  },
  { name: "proof-first", focus: "Lead with unmistakable visual/numeric proof or transformation in frame 1." },
  {
    name: "native-ugc",
    focus: "Authentic Saudi/Khaleeji creator voice with conversational hook inside safe zones.",
  },
];
const hookSchema = {
  type: "object",
  properties: {
    hook_line: { type: "string" },
    visual_first_3s: { type: "string" },
    rationale: { type: "string" },
  },
  required: ["hook_line", "visual_first_3s", "rationale"],
};
const hooks = (
  await parallel(
    angles.map(
      (a) => () =>
        ask(
          `Read brief at ${briefPath}, locked theme ${themeRes.theme_lock_path}, and metaphor '${themeRes.visual_metaphor}'. Propose one 3-second hook for platforms ${JSON.stringify(platforms)} using angle '${a.name}': ${a.focus} Check safe zones via montage_safe_zone_check.`,
          { label: `Hook: ${a.name}`, agentType: "ad-montage:hook-strategist", schema: hookSchema },
        ),
    ),
  )
).filter(Boolean);
phase("2. Paced Script & Theme-Locked Storyboard (ad-script-director + montage-crew-worker)");
const scriptRes = await ask(
  `Follow the scenario in ${input.mood_path}. Select the strongest hook from ${JSON.stringify(hooks)} against ${briefPath} and ${themeRes.visual_direction_path}. Write a ${targetSeconds}s script verified with montage_script_pacing_check into ${outputDir}.`,
  {
    label: "Script Director",
    agentType: "ad-montage:ad-script-director",
    schema: {
      type: "object",
      properties: {
        winning_hook: { type: "string" },
        script_path: { type: "string" },
        estimated_seconds: { type: "number" },
      },
      required: ["winning_hook", "script_path", "estimated_seconds"],
    },
  },
);
const boardRes = await ask(
  `Build shot-by-shot storyboard in ${outputDir} from ${scriptRes.script_path}, ${briefPath}, and visual direction ${themeRes.visual_direction_path} following montage-storyboard skill.`,
  {
    label: "Storyboard Crew",
    agentType: "ad-montage:montage-crew-worker",
    schema: {
      type: "object",
      properties: { storyboard_path: { type: "string" } },
      required: ["storyboard_path"],
    },
  },
);
phase("3. Parallel Assets & Sound");
const [assetRes, soundRes] = requireAll(
  await parallel(
    ["assets", "sound"].map(
      (lane) => () =>
        ask(
          `Prepare ${lane} plan/files in ${outputDir} aligned to ${themeRes.theme_lock_path} and ${themeRes.visual_direction_path} for storyboard ${boardRes.storyboard_path} following montage-${lane}/SKILL.md.`,
          {
            label: `Crew: ${lane}`,
            agentType: "ad-montage:montage-crew-worker",
            schema: {
              type: "object",
              properties: {
                status: { type: "string" },
                outputs: { type: "array", items: { type: "string" } },
              },
              required: ["status", "outputs"],
            },
          },
        ),
    ),
  ),
);
phase("4. Edit, Locked Arabic Captions & Theme Audit");
const editRes = await ask(
  `Assemble edit & word-level Arabic RTL captions in ${outputDir} using ASS colors from ${themeRes.theme_lock_path} and inputs ${JSON.stringify(scriptRes)}, ${JSON.stringify(boardRes)}, ${JSON.stringify(assetRes)}, ${JSON.stringify(soundRes)} following montage-build (built-in studio engine, timeline.json with a passing lint), montage-edit and montage-captions skills.`,
  {
    label: "Edit & Captions",
    agentType: "ad-montage:montage-crew-worker",
    schema: {
      type: "object",
      properties: { render_path: { type: "string" }, notes: { type: "string" } },
      required: ["render_path", "notes"],
    },
  },
);
phase("5. Independent 8-Dimension Pre-Publish QA Gate");
const qaVerdict = await ask(
  `Audit rendered ad at ${editRes.render_path} against brief ${briefPath}, theme ${themeRes.theme_lock_path}, and platforms ${JSON.stringify(platforms)}. Follow ad-qa checklist + montage_theme_audit strictly and write <=5 crisp Arabic lines.`,
  {
    label: "Independent Ad Auditor",
    agentType: "ad-montage:ad-auditor",
    schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        score_summary: { type: "string" },
        blockers: { type: "array", items: { type: "string" } },
        arabic_summary: { type: "string" },
      },
      required: ["verdict", "score_summary", "blockers", "arabic_summary"],
    },
  },
);
log(qaVerdict.arabic_summary);
return { script: scriptRes, storyboard: boardRes, edit: editRes, qa: qaVerdict };
