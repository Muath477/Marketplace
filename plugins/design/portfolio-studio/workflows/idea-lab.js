export const meta = {
  name: "idea-lab",
  description: "Five concept inventors, one lens each, invent concepts from his own world; a cliché hunter attacks them; a blind judge ranks them; a color designer makes a comfortable palette for the top three",
  phases: [{ title: "1. Five lenses in parallel" }, { title: "2. Cliché hunt" }, { title: "3. Blind judging" }, { title: "4. Palettes for the top three" }],
};

const input = typeof args === "string" ? { brief_path: args } : args || {};
const folder = input.output_dir ?? "portfolio-site";
const lenses = input.lenses ?? ["place", "domain", "material", "borrowed", "inversion"];
const text = { type: "string" };
const list = (items) => ({ type: "array", items });

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("1. Five lenses in parallel");
const conceptSchema = { type: "object", properties: { lens: text, concepts: list({ type: "object", properties: { name: text }, required: ["name"] }) }, required: ["concepts"] };
const batches = await parallel(
  lenses.map((lens) => () => ask(`Lens: ${lens}. Brief: ${input.brief_path}. Write your concepts to ${folder}/ideas/${lens}.json.`, {
    label: `Lens ${lens}`, agentType: "portfolio-studio:concept-inventor", schema: conceptSchema,
  })),
);
const concepts = batches.flatMap((batch, index) => batch.concepts.map((concept) => ({ ...concept, lens: lenses[index] })));

phase("2. Cliché hunt");
const hunt = await ask(`Concepts: ${JSON.stringify(concepts)}`, {
  label: "Cliché hunter",
  agentType: "portfolio-studio:cliche-hunter",
  schema: { type: "object", properties: { reviews: list({ type: "object", properties: { name: text, verdict: text, mutation: text } }) }, required: ["reviews"] },
});
const killed = new Set(hunt.reviews.filter((review) => review.verdict === "kill").map((review) => review.name));
const survivors = concepts.filter((concept) => !killed.has(concept.name)).map((concept) => {
  const review = hunt.reviews.find((item) => item.name === concept.name);
  return review && review.verdict === "mutate" ? { ...concept, mutation: review.mutation } : concept;
});

phase("3. Blind judging");
const anonymous = survivors.map(({ lens, ...concept }) => concept);
const judged = await ask(`Concepts, authors hidden: ${JSON.stringify(anonymous)}. Brief: ${input.brief_path}.`, {
  label: "Judge",
  agentType: "portfolio-studio:concept-judge",
  schema: { type: "object", properties: { scores: list({ type: "object" }), top3: list(text), why: text }, required: ["top3"] },
});
const top = survivors.filter((concept) => judged.top3.includes(concept.name));

phase("4. Palettes for the top three");
const palettes = await parallel(
  top.map((concept) => () => ask(`Concept: ${JSON.stringify(concept)}. Write tokens to ${folder}/ideas/${concept.name.replace(/\W+/g, "-")}-tokens.css.`, {
    label: `Palette ${concept.name}`, agentType: "portfolio-studio:color-designer",
    schema: { type: "object", properties: { base_hue: { type: "number" }, jobs: { type: "object" } }, required: ["jobs"] },
  })),
);

log("ثلاث أفكار جاهزة، اختر وحدة");
return { top: top.map((concept, index) => ({ ...concept, palette: palettes[index] })), scores: judged.scores, killed: [...killed] };
