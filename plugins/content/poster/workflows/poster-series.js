export const meta = {
  name: "poster-series",
  description: "Write, build and review a set of matching posters in several sizes",
  phases: [
    { title: "1. Series Arabic/English Copywriting" },
    { title: "2. Parallel Series Build & Contrast/Bleed Checks" },
    { title: "3. Independent Series Visual & Print Review" },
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
const items = input.items ?? [{ slug: "main", angle: "core offer" }];
const sizes = input.sizes ?? ["A3", "instagram-4x5", "story-9x16"];
const outRoot = input.output_dir ?? "poster-series";
phase("1. Series Arabic/English Copywriting");
const copies = (
  await parallel(
    items.map(
      (it) => () =>
        ask(
          `Read brief ${briefPath}. Write poster copy for series item '${it.slug}' (angle: ${it.angle}) using poster:poster-copy and poster:poster-arabic rules. Keep every fact verbatim.`,
          {
            label: `Copy: ${it.slug}`,
            agentType: "poster:poster-copywriter",
            schema: {
              type: "object",
              properties: {
                slug: { type: "string" },
                headline: { type: "string" },
                subhead: { type: "string" },
                cta: { type: "string" },
              },
              required: ["slug", "headline", "subhead", "cta"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("2. Parallel Series Build & Contrast/Bleed Checks");
const builds = (
  await parallel(
    copies.map(
      (c) => () =>
        ask(
          `Build poster and size variants ${JSON.stringify(sizes)} in ${`${outRoot}/${c.slug}`} from brief ${briefPath} and copy ${JSON.stringify(c)}. Run poster_check.py and verify contrast >= 5.5:1.`,
          {
            label: `Build: ${c.slug}`,
            agentType: "poster:poster-builder",
            schema: {
              type: "object",
              properties: {
                slug: { type: "string" },
                preview_png: { type: "string" },
                check_report: { type: "string" },
                passed: { type: "boolean" },
              },
              required: ["slug", "preview_png", "check_report", "passed"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("3. Independent Series Visual & Print Review");
const reviews = (
  await parallel(
    builds.map(
      (b) => () =>
        ask(
          `Independently inspect preview ${b.preview_png}, check report ${b.check_report}, and brief ${briefPath}. Return 3-second read, max 5 fixes, and Verdict: ship or Verdict: fix.`,
          {
            label: `Review: ${b.slug}`,
            agentType: "poster:poster-reviewer",
            schema: {
              type: "object",
              properties: {
                slug: { type: "string" },
                verdict: { type: "string" },
                fixes: { type: "array", items: { type: "string" } },
              },
              required: ["slug", "verdict", "fixes"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
log(`Poster series complete: ${reviews.length} items reviewed`);
return { builds: builds, reviews: reviews };
