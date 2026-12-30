export const meta = {
  name: "discovery",
  description: "Think together before designing: gather his facts and proof from repos, then ask him short questions with a recommended answer each until the brief is complete",
  phases: [{ title: "1. Facts and proof in parallel" }, { title: "2. Questions for him" }, { title: "3. Brief" }],
};

const input = typeof args === "string" ? { markdown_path: args } : args || {};
const folder = input.output_dir ?? "portfolio-site";
const text = { type: "string" };
const list = (items) => ({ type: "array", items });

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("1. Facts and proof in parallel");
const [facts, proof] = await parallel([
  () => ask(`Sources: markdown ${input.markdown_path ?? "(none)"}, GitHub user ${input.github_user ?? "(none)"}, folder ${input.projects_dir ?? "(none)"}. Write ${folder}/profile.md.`, {
    label: "Facts",
    agentType: "portfolio-studio:career-interviewer",
    schema: { type: "object", properties: { profile_path: text, questions: list(text) }, required: ["profile_path"] },
  }),
  () => ask(`Repos: ${JSON.stringify(input.repos ?? [])}. Live pages: ${JSON.stringify(input.live_pages ?? [])}. Media folder: ${folder}/media. Facts file: ${folder}/facts.md.`, {
    label: "Proof",
    agentType: "portfolio-studio:evidence-collector",
    schema: { type: "object", properties: { facts_path: text, media: list(text), decisions: list(text), limits: list(text) }, required: ["facts_path"] },
  }),
]);

phase("2. Questions for him");
const brief = await ask(
  `Facts: ${facts.profile_path} and ${proof.facts_path}. His answers so far: ${JSON.stringify(input.answers ?? {})}. Write ${folder}/brief.md.`,
  { label: "Discovery", agentType: "portfolio-studio:discovery-partner", schema: { type: "object", properties: { brief_path: text, questions: list(text) }, required: ["brief_path", "questions"] } },
);

phase("3. Brief");
const open = [...(facts.questions ?? []), ...brief.questions];
if (open.length > 0) {
  log("عندي أسئلة قبل ما نبتكر الفكرة");
  return { stopped_for_questions: true, questions: open, brief_path: brief.brief_path, facts_path: proof.facts_path };
}
log("الملخص جاهز، نروح لمختبر الأفكار");
return { brief_path: brief.brief_path, profile_path: facts.profile_path, facts_path: proof.facts_path, media: proof.media, limits: proof.limits };
