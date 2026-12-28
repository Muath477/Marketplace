export const meta = {
  name: "ad-cutdowns-flow",
  description:
    "Turn one finished ad into 6, 15 and 30 second cuts per platform, with two hooks each and an independent check of every render",
  phases: [
    { title: "1. Platform-Native A/B Hook Strategy" },
    { title: "2. Parallel Cutdown Rendering & Captions" },
    { title: "3. Parallel Independent ad-auditor QA Gate" },
  ],
};

const input = typeof args === "string" ? { brief_path: args } : args || {};

if (!input.brief_path) throw new Error("Missing input: brief_path");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const briefPath = input.brief_path;
const masterDir = input.master_dir ?? "projects/current";
const platforms = input.platforms ?? ["tiktok", "reels", "snapchat"];
const durations = input.durations ?? [6, 15, 30];
const outDir = input.output_dir ?? `${masterDir}/cutdowns`;
phase("1. Platform-Native A/B Hook Strategy");
const hooks = (
  await parallel(
    platforms.map(
      (p) => () =>
        ask(
          `Read brief ${briefPath}. Design 2 distinct 0-3s KSA hooks tailored for '${p}' across durations ${JSON.stringify(durations)}s. Keep claims strictly from brief.`,
          {
            label: `Hooks: ${p}`,
            agentType: "ad-montage:hook-strategist",
            schema: {
              type: "object",
              properties: {
                platform: { type: "string" },
                hook_a: { type: "string" },
                hook_b: { type: "string" },
              },
              required: ["platform", "hook_a", "hook_b"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("2. Parallel Cutdown Rendering & Captions");
const cutdownJobs = platforms.flatMap((p) => durations.map((d) => ({ platform: p, duration: d })));
const renders = (
  await parallel(
    cutdownJobs.map(
      (j) => () =>
        ask(
          `Build ${j.duration}s cutdown for ${j.platform} in ${`${outDir}/${j.platform}_${j.duration}s`} using master ${masterDir}, hooks ${JSON.stringify(hooks)}, and safe-zone constraints.`,
          {
            label: `Cutdown: ${j.platform} ${j.duration}s`,
            agentType: "ad-montage:montage-crew-worker",
            schema: {
              type: "object",
              properties: {
                platform: { type: "string" },
                duration: { type: "integer" },
                render_path: { type: "string" },
              },
              required: ["platform", "duration", "render_path"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("3. Parallel Independent ad-auditor QA Gate");
const qaResults = (
  await parallel(
    renders.map(
      (r) => () =>
        ask(
          `Independently audit cutdown ${r.render_path} (${r.platform} ${r.duration}s) against brief ${briefPath}. Check ffprobe, frames, safe zones, Arabic captions, and -14 LUFS loudness.`,
          {
            label: `QA: ${r.platform} ${r.duration}s`,
            agentType: "ad-montage:ad-auditor",
            schema: {
              type: "object",
              properties: {
                render_path: { type: "string" },
                verdict: { type: "string" },
                blockers: { type: "array", items: { type: "string" } },
              },
              required: ["render_path", "verdict", "blockers"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
log(`Cutdowns QA complete: ${qaResults.length} renders audited`);
return { hooks: hooks, renders: renders, qa: qaResults };
