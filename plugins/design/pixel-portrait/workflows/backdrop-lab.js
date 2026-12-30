export const meta = {
  name: "backdrop-lab",
  description: "Five inventors, one lens each, invent backdrop concepts from his world; a cliché hunter attacks them; the top concepts are rendered in light and dark; a thumbnail tester and a likeness judge pick the one that reads at 20 px and still looks like him",
  phases: [{ title: "1. Five lenses" }, { title: "2. Cliché hunt" }, { title: "3. Render" }, { title: "4. Small size and likeness" }],
};

const input = args || {};
const folder = input.output_dir ?? "pixel-out/backdrops";
const lenses = input.lenses ?? ["place", "domain", "material", "borrowed", "inversion"];
const text = { type: "string" };
const list = (items) => ({ type: "array", items });

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("1. Five lenses");
const batches = await parallel(lenses.map((lens) => () => ask(`Lens: ${lens}. Brief: ${input.brief_path}.`, {
  label: `Lens ${lens}`, agentType: "pixel-portrait:backdrop-inventor",
  schema: { type: "object", properties: { concepts: list({ type: "object", properties: { name: text }, required: ["name"] }) }, required: ["concepts"] },
})));
const concepts = batches.flatMap((batch, index) => batch.concepts.map((concept) => ({ ...concept, lens: lenses[index] })));

phase("2. Cliché hunt");
const hunt = await ask(`Concepts: ${JSON.stringify(concepts)}`, {
  label: "Cliché hunter", agentType: "pixel-portrait:avatar-cliche-hunter",
  schema: { type: "object", properties: { reviews: list({ type: "object", properties: { name: text, verdict: { type: "string", enum: ["keep", "mutate", "kill"] }, mutation: text }, required: ["name", "verdict"] }) }, required: ["reviews"] },
});
const keep = hunt.reviews.filter((review) => review.verdict !== "kill").slice(0, input.render_count ?? 3);

phase("3. Render");
const renders = await parallel(keep.map((review) => () => ask(
  `Concept: ${JSON.stringify(concepts.find((concept) => concept.name === review.name))}. Change: ${review.mutation ?? "none"}. Subject: ${input.subject}. Write into ${folder}/${review.name.replace(/[^\p{L}\p{N}]+/gu, "-")}, light and dark.`,
  { label: `Render ${review.name}`, agentType: "pixel-portrait:backdrop-designer", schema: { type: "object", properties: { files: list(text) }, required: ["files"] } },
)));
const files = renders.flatMap((render) => render.files);

phase("4. Small size and likeness");
const [thumbs, likeness] = await parallel([
  () => ask(`Candidates: ${JSON.stringify(files)}`, { label: "Thumbnails", agentType: "pixel-portrait:thumbnail-tester", schema: { type: "object", properties: { best: text, fixes: list(text) }, required: ["best"] } }),
  () => ask(`Source: ${input.subject}. Candidates: ${JSON.stringify(files)}. Brief: ${input.brief_path}.`, { label: "Likeness", agentType: "pixel-portrait:likeness-judge", schema: { type: "object", properties: { best: text }, required: ["best"] } }),
]);

log("الخلفيات جاهزة، اختر وحدة");
return { concepts: keep, files, best_at_small_size: thumbs.best, best_likeness: likeness.best, fixes: thumbs.fixes };
