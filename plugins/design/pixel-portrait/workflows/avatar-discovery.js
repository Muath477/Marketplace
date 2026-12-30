export const meta = {
  name: "avatar-discovery",
  description: "Ask him short questions with a recommended answer each until the avatar brief is complete: placements and smallest size, feeling, must-keep features, style, his world and colors",
  phases: [{ title: "1. Questions" }, { title: "2. Brief" }],
};

const input = typeof args === "string" ? { photo: args } : args || {};
const folder = input.output_dir ?? "pixel-out";
const text = { type: "string" };

phase("1. Questions");
const brief = await agent(
  `Photo or portrait: ${input.photo ?? "(none)"}. His answers so far: ${JSON.stringify(input.answers ?? {})}. Write ${folder}/avatar-brief.md.`,
  { label: "Discovery", agentType: "pixel-portrait:avatar-discovery", schema: { type: "object", properties: { brief_path: text, questions: { type: "array", items: text } }, required: ["brief_path", "questions"] } },
);

phase("2. Brief");
if (brief.questions.length > 0) {
  log("عندي أسئلة قبل الرسم");
  return { stopped_for_questions: true, questions: brief.questions, brief_path: brief.brief_path };
}
log("الملخص جاهز");
return { brief_path: brief.brief_path };
