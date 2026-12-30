export const meta = {
  name: "expert-panel",
  description: "Six blind reviewers at once on the built site (eye-before-reading, senior designer, staff engineer, Arabic reader, recruiter, fact guard), then one ranked fix list",
  phases: [{ title: "1. Six reviewers in parallel" }, { title: "2. One ranked fix list" }],
};

const input = args || {};
const shots = input.screenshots ?? [];
const references = input.reference_screenshots ?? [];
const text = { type: "string" };
const list = (items) => ({ type: "array", items });
const review = { type: "object", properties: { verdict: text, score: { type: "number" }, fixes: list(text) }, required: ["fixes"] };

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("1. Six reviewers in parallel");
const [glance, design, engineer, arabic, recruiter, facts] = await parallel([
  () => ask(`Screenshots: ${JSON.stringify(shots)}. Brief: ${input.brief_path}.`, { label: "Glance", agentType: "portfolio-studio:glance-tester", schema: review }),
  () => ask(`Screenshots: ${JSON.stringify(shots)}. References: ${JSON.stringify(references)}.`, { label: "Designer", agentType: "portfolio-studio:design-critic", schema: review }),
  () => ask(`Site: ${input.site}. Content: ${input.profile_path}. Repos: ${JSON.stringify(input.repos ?? [])}.`, { label: "Engineer", agentType: "portfolio-studio:hiring-engineer", schema: review }),
  () => ask(`Site: ${input.site}. Screenshots: ${JSON.stringify(shots)}.`, { label: "Arabic", agentType: "portfolio-studio:arabic-reader", schema: review }),
  () => ask(`First-screen screenshots: ${JSON.stringify(shots.slice(0, 3))}.`, { label: "Recruiter", agentType: "portfolio-studio:recruiter-reader", schema: { type: "object", properties: { score: { type: "number" }, hesitation: text }, required: ["score", "hesitation"] } }),
  () => ask(`Site data: ${input.profile_path}. Facts: ${input.facts_path}.`, { label: "Facts", agentType: "portfolio-studio:fact-guard", schema: { type: "object", properties: { ok: { type: "boolean" }, unsupported: list(text) }, required: ["ok"] } }),
]);

phase("2. One ranked fix list");
const fixes = [
  ...(facts.unsupported ?? []).map((item) => `P0 fact: ${item}`),
  ...arabic.fixes.map((item) => `Arabic: ${item}`),
  ...glance.fixes.map((item) => `Glance: ${item}`),
  ...design.fixes.map((item) => `Design: ${item}`),
  ...engineer.fixes.map((item) => `Engineering: ${item}`),
  ...(recruiter.score < 8 ? [`Recruiter: ${recruiter.hesitation}`] : []),
];
log(fixes.length === 0 ? "اللجنة راضية" : `اللجنة طلعت ${fixes.length} تعديل`);
return { scores: { design: design.score, engineer: engineer.score, recruiter: recruiter.score }, fixes };
