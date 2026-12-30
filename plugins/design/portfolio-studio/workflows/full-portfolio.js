export const meta = {
  name: "full-portfolio",
  description: "From nothing to a reviewed site: facts and proof, questions for him, an idea lab with five lenses, his pick, a locked visual system, the build, a six-reviewer panel and one fix round",
  phases: [
    { title: "1. Facts, proof and questions" },
    { title: "2. Idea lab" },
    { title: "3. System and copy in parallel" },
    { title: "4. Build and screenshots" },
    { title: "5. Expert panel" },
    { title: "6. One fix round" },
  ],
};

const input = typeof args === "string" ? { markdown_path: args } : args || {};
const folder = input.output_dir ?? "portfolio-site";
const text = { type: "string" };
const list = (items) => ({ type: "array", items });
const review = { type: "object", properties: { verdict: text, score: { type: "number" }, fixes: list(text) }, required: ["fixes"] };

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("1. Facts, proof and questions");
const [facts, proof] = await parallel([
  () => ask(`Sources: markdown ${input.markdown_path ?? "(none)"}, GitHub user ${input.github_user ?? "(none)"}, folder ${input.projects_dir ?? "(none)"}. Write ${folder}/profile.md.`, {
    label: "Facts", agentType: "portfolio-studio:career-interviewer",
    schema: { type: "object", properties: { profile_path: text, questions: list(text) }, required: ["profile_path"] },
  }),
  () => ask(`Repos: ${JSON.stringify(input.repos ?? [])}. Live pages: ${JSON.stringify(input.live_pages ?? [])}. Media folder: ${folder}/media. Facts file: ${folder}/facts.md.`, {
    label: "Proof", agentType: "portfolio-studio:evidence-collector",
    schema: { type: "object", properties: { facts_path: text, media: list(text), limits: list(text) }, required: ["facts_path"] },
  }),
]);
const brief = await ask(`Facts: ${facts.profile_path} and ${proof.facts_path}. His answers: ${JSON.stringify(input.answers ?? {})}. Write ${folder}/brief.md.`, {
  label: "Discovery", agentType: "portfolio-studio:discovery-partner",
  schema: { type: "object", properties: { brief_path: text, questions: list(text) }, required: ["brief_path", "questions"] },
});
const open = [...(facts.questions ?? []), ...brief.questions];
if (open.length > 0 && !input.answers) {
  log("عندي أسئلة قبل ما نكمل");
  return { stopped_for_questions: true, questions: open, brief_path: brief.brief_path };
}

phase("2. Idea lab");
let concept = input.concept;
if (!concept) {
  const lenses = ["place", "domain", "material", "borrowed", "inversion"];
  const batches = await parallel(lenses.map((lens) => () => ask(`Lens: ${lens}. Brief: ${brief.brief_path}.`, {
    label: `Lens ${lens}`, agentType: "portfolio-studio:concept-inventor",
    schema: { type: "object", properties: { concepts: list({ type: "object", properties: { name: text }, required: ["name"] }) }, required: ["concepts"] },
  })));
  const ideas = batches.flatMap((batch) => batch.concepts);
  const hunt = await ask(`Concepts: ${JSON.stringify(ideas)}`, {
    label: "Cliché hunter", agentType: "portfolio-studio:cliche-hunter",
    schema: { type: "object", properties: { reviews: list({ type: "object", properties: { name: text, verdict: text } }) }, required: ["reviews"] },
  });
  const killed = new Set(hunt.reviews.filter((item) => item.verdict === "kill").map((item) => item.name));
  const judged = await ask(`Concepts, authors hidden: ${JSON.stringify(ideas.filter((idea) => !killed.has(idea.name)))}. Brief: ${brief.brief_path}.`, {
    label: "Judge", agentType: "portfolio-studio:concept-judge",
    schema: { type: "object", properties: { top3: list(text), scores: list({ type: "object" }) }, required: ["top3"] },
  });
  log("ثلاث أفكار جاهزة، اختر وحدة وشغّل الوركفلو مرة ثانية مع concept");
  return { stopped_for_choice: true, top3: ideas.filter((idea) => judged.top3.includes(idea.name)), scores: judged.scores };
}

phase("3. System and copy in parallel");
const copySchema = { type: "object", properties: { fields: { type: "object" } }, required: ["fields"] };
const [palette, system, arabic, english] = await parallel([
  () => ask(`Concept: ${JSON.stringify(concept)}. Write ${folder}/tokens.css.`, { label: "Color", agentType: "portfolio-studio:color-designer", schema: { type: "object", properties: { jobs: { type: "object" } }, required: ["jobs"] } }),
  () => ask(`Concept: ${JSON.stringify(concept)}. Brief: ${brief.brief_path}. Lock layout, type and motion.`, { label: "System", agentType: "portfolio-studio:design-director", schema: { type: "object", properties: { layout: text, theme: { type: "object" } }, required: ["layout"] } }),
  () => ask(`Language: Arabic. Facts: ${facts.profile_path}. Brief: ${brief.brief_path}.`, { label: "Arabic copy", agentType: "portfolio-studio:copy-architect", schema: copySchema }),
  () => ask(`Language: English. Facts: ${facts.profile_path}. Brief: ${brief.brief_path}.`, { label: "English copy", agentType: "portfolio-studio:copy-architect", schema: copySchema }),
]);

phase("4. Build and screenshots");
const build = await ask(
  `Apply copy ${JSON.stringify({ ar: arabic.fields, en: english.fields })} to ${facts.profile_path}. Layout ${system.layout}, tokens ${folder}/tokens.css, color jobs ${JSON.stringify(palette.jobs)}, concept ${JSON.stringify(concept)}. Build into ${folder}/dist.`,
  { label: "Builder", agentType: "portfolio-studio:frontend-builder", schema: { type: "object", properties: { site: text }, required: ["site"] } },
);
const browser = await ask(`Check the site in ${build.site}; save phone and desktop screenshots in both languages.`, {
  label: "Browser", agentType: "portfolio-studio:browser-auditor", schema: { ...review, properties: { ...review.properties, screenshots: list(text) } },
});
const shots = browser.screenshots ?? [];

phase("5. Expert panel");
const [glance, design, engineer, arabicReview, recruiter, factCheck] = await parallel([
  () => ask(`Screenshots: ${JSON.stringify(shots)}. Brief: ${brief.brief_path}.`, { label: "Glance", agentType: "portfolio-studio:glance-tester", schema: review }),
  () => ask(`Screenshots: ${JSON.stringify(shots)}. References: ${JSON.stringify(input.reference_screenshots ?? [])}.`, { label: "Designer", agentType: "portfolio-studio:design-critic", schema: review }),
  () => ask(`Site: ${build.site}. Content: ${facts.profile_path}. Repos: ${JSON.stringify(input.repos ?? [])}.`, { label: "Engineer", agentType: "portfolio-studio:hiring-engineer", schema: review }),
  () => ask(`Site: ${build.site}. Screenshots: ${JSON.stringify(shots)}.`, { label: "Arabic", agentType: "portfolio-studio:arabic-reader", schema: review }),
  () => ask(`First-screen screenshots: ${JSON.stringify(shots.slice(0, 3))}.`, { label: "Recruiter", agentType: "portfolio-studio:recruiter-reader", schema: { type: "object", properties: { score: { type: "number" }, hesitation: text }, required: ["score", "hesitation"] } }),
  () => ask(`Site data: ${facts.profile_path}. Facts: ${proof.facts_path}.`, { label: "Facts", agentType: "portfolio-studio:fact-guard", schema: { type: "object", properties: { ok: { type: "boolean" }, unsupported: list(text) }, required: ["ok"] } }),
]);
const fixes = [...(factCheck.unsupported ?? []), ...arabicReview.fixes, ...glance.fixes, ...design.fixes, ...engineer.fixes, ...(recruiter.score < 8 ? [recruiter.hesitation] : [])];

phase("6. One fix round");
let final = browser;
if (fixes.length > 0) {
  await ask(`Fix in ${build.site} and ${facts.profile_path}: ${JSON.stringify(fixes)}. Unsupported claims are removed, not reworded.`, {
    label: "Fixes", agentType: "portfolio-studio:frontend-builder", schema: { type: "object", properties: { fixed: list(text) } },
  });
  final = await ask(`Check the site in ${build.site} again.`, { label: "Browser again", agentType: "portfolio-studio:browser-auditor", schema: review });
}

log(final.verdict === "ship" ? "البورتفوليو جاهز" : "باقي تعديلات قبل النشر");
return { site: build.site, scores: { design: design.score, engineer: engineer.score, recruiter: recruiter.score }, fixes, final };
