export const meta = {
  name: "ad-theme-direction-flow",
  description:
    "Find the visual idea and lock colors, motion and caption style for a video ad before production starts",
  phases: [
    { title: "1. Deep Creative Thinking & Silent-3s Metaphor" },
    { title: "2. Brand Extract / Idea-Born Theme Lock" },
    { title: "3. Competing Visual-Metaphor Hooks (Theme-Locked)" },
    { title: "4. Storyboard Direction & Theme Audit" },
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
const projectDir = input.project_dir ?? "projects/theme-current";
const brandSource = input.brand_source ?? "";
const platforms = input.platforms ?? ["tiktok", "reels", "snapchat"];
phase("1. Deep Creative Thinking & Silent-3s Metaphor");
const thinkRes = await ask(
  `Execute ad-deep-think for: ${briefOrTopic}.
Write ${projectDir}/thinking-dossier.md covering:
1) 5-Whys buyer tension and main Saudi viewer objection
2) Strongest creative lens & silent-autoplay 3-second visual_metaphor
3) Recommended energy, cut rhythm, and 3 banned clichés.`,
  {
    label: "Creative Director: Deep Think",
    agentType: "ad-montage:ad-creative-director",
    schema: {
      type: "object",
      properties: {
        idea_core: { type: "string" },
        visual_metaphor: { type: "string" },
        energy: { type: "string" },
        dossier_path: { type: "string" },
      },
      required: ["idea_core", "visual_metaphor", "energy", "dossier_path"],
    },
  },
);
phase("2. Brand Extract / Idea-Born Theme Lock");
const themeRes = await ask(
  `Execute ad-theme-direction inside ${projectDir} from ${thinkRes.dossier_path}.
Brand source: ${brandSource || "(none — synthesize idea-born theme)"}.
1) If brand_source exists, run montage_theme_extract first.
2) Pair '${thinkRes.energy}' energy and metaphor '${thinkRes.visual_metaphor}' with palette, ASS caption colors, Arabic fonts, cut tempo, grade mood, and sound texture.
3) Lock theme via montage_theme_lock (enforce >= 4.5:1 caption and end-card contrast).`,
  {
    label: "Creative Director: Theme Lock",
    agentType: "ad-montage:ad-creative-director",
    schema: {
      type: "object",
      properties: {
        mode: { type: "string" },
        theme_lock_path: { type: "string" },
        visual_direction_path: { type: "string" },
        rationale: { type: "string" },
      },
      required: ["mode", "theme_lock_path", "visual_direction_path", "rationale"],
    },
  },
);
phase("3. Competing Visual-Metaphor Hooks (Theme-Locked)");
const hooks = (
  await parallel(
    ["silent-proof-hook", "contrarian-cut", "ksa-relatable-open"].map(
      (style) => () =>
        ask(
          `Using ${themeRes.theme_lock_path} and ${thinkRes.dossier_path}, craft a 3-second Arabic hook (<= 8 words) + Frame-1 visual shot following style '${style}' inside safe zones ${JSON.stringify(platforms)}. Verify via montage_safe_zone_check.`,
          {
            label: `Hook: ${style}`,
            agentType: "ad-montage:hook-strategist",
            schema: {
              type: "object",
              properties: {
                hook_line: { type: "string" },
                frame_1_visual: { type: "string" },
                caption_placement: { type: "string" },
              },
              required: ["hook_line", "frame_1_visual", "caption_placement"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("4. Storyboard Direction & Theme Audit");
const auditRes = await ask(
  `Pick the sharpest hook from ${JSON.stringify(hooks)} matching ${themeRes.visual_direction_path}.
Write a concise storyboard.md in ${projectDir} tied to the locked palette & tempo, then run montage_theme_audit and montage_script_pacing_check. Return <=5 crisp Saudi Arabic lines.`,
  {
    label: "Script & Theme Check",
    agentType: "ad-montage:ad-script-director",
    schema: {
      type: "object",
      properties: {
        storyboard_path: { type: "string" },
        theme_audit_passed: { type: "boolean" },
        arabic_summary: { type: "string" },
      },
      required: ["storyboard_path", "theme_audit_passed", "arabic_summary"],
    },
  },
);
log(auditRes.arabic_summary);
return { thinking: thinkRes, theme: themeRes, hooks: hooks, audit: auditRes };
