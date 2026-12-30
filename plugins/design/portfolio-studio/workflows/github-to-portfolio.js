export const meta = {
  name: "github-to-portfolio",
  description: "Reads a GitHub account, picks two to six real projects, writes profile.md in both languages, then hands it to the full build",
  phases: [{ title: "1. Read GitHub" }, { title: "2. Pick and write" }, { title: "3. Full build" }],
};

const input = typeof args === "string" ? { github_user: args } : args || {};
if (!input.github_user) throw new Error("Missing input: github_user");
const folder = input.output_dir ?? "portfolio-site";

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const list = (items) => ({ type: "array", items });
const text = { type: "string" };

phase("1. Read GitHub");
const scan = await ask(
  `Read GitHub user ${input.github_user}: profile, pinned and recent repositories with stars, languages, last push, description and README. Leave out forks with no own commits.`,
  {
    label: "GitHub reader",
    agentType: "portfolio-studio:career-interviewer",
    schema: { type: "object", properties: { repositories: list({ type: "object" }), profile: { type: "object" } }, required: ["repositories"] },
  },
);

phase("2. Pick and write");
const facts = await ask(
  `From these repositories pick two to six that show range and are finished, and write ${folder}/profile.md in both languages. Repositories: ${JSON.stringify(scan.repositories)}`,
  {
    label: "Profile writer",
    agentType: "portfolio-studio:career-interviewer",
    schema: { type: "object", properties: { profile_path: text, questions: list(text) }, required: ["profile_path", "questions"] },
  },
);

if (facts.questions.length > 0 && !input.answers_given) {
  log("اكتب أجوبتك في profile.md ثم شغّل full-portfolio");
  return { stopped_for_questions: true, questions: facts.questions, profile_path: facts.profile_path };
}

phase("3. Full build");
log("شغّل full-portfolio مع markdown_path وanswers_given");
return { profile_path: facts.profile_path, next: { workflow: "portfolio-studio:full-portfolio", markdown_path: facts.profile_path, output_dir: folder, answers_given: true } };
