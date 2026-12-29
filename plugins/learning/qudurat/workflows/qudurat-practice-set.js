export const meta = {
  name: "qudurat-practice-set",
  description: "One agent writes original practice questions, a second solves them blind, the tool checks the format, and only questions both agree on are kept",
  phases: [{ title: "Write" }, { title: "Solve blind" }, { title: "Keep" }],
};

const input = typeof args === "string" ? { section: args } : args || {};
if (!input.exam) throw new Error("Missing input: exam (qudurat, tahsili or step)");
if (!input.section) throw new Error("Missing input: section");
if (!input.plugin_dir) throw new Error("Missing input: plugin_dir, the folder of this plugin");

const tools = `node ${input.plugin_dir}/mcp/call_tool.mjs`;
const count = Math.min(Math.max(Math.round(Number(input.count) || 10), 1), 30);
const level = input.level ?? "medium";
const workdir = input.workdir ?? "qudurat";
const questionShape = {
  type: "object",
  required: ["questions"],
  properties: {
    questions: {
      type: "array",
      items: {
        type: "object",
        required: ["stem", "options", "answer", "explanation"],
        properties: { stem: { type: "string" }, options: { type: "array", items: { type: "string" } }, answer: { type: "string", enum: ["A", "B", "C", "D"] }, explanation: { type: "string" } },
      },
    },
  },
};

phase("Write");
const written = await agent(
  `Write ${count} original ${input.exam} practice questions for the section "${input.section}" at ${level} level, in Arabic (English for STEP). Never copy a real exam question. Each has 4 options, one answer letter A to D, and a short Arabic explanation of why the answer is right and why the tempting option is wrong. Spread the answer letters.`,
  { label: "question-writer", phase: "Write", agentType: "qudurat:question-writer", schema: questionShape },
);
if (!written || written.questions.length === 0) throw new Error("The writer returned no questions.");

phase("Solve blind");
const blind = written.questions.map((question, index) => ({ number: index + 1, stem: question.stem, options: question.options.map((text, position) => `${"ABCD"[position]}) ${text}`) }));
const solved = await agent(
  `Solve each question without any key. Answer with the Latin letter A, B, C or D only, and one line why. Mark "two answers" when more than one option is defensible. Questions: ${JSON.stringify(blind)}`,
  {
    label: "question-checker",
    phase: "Solve blind",
    agentType: "qudurat:question-checker",
    schema: { type: "object", required: ["answers"], properties: { answers: { type: "array", items: { type: "object", properties: { number: { type: "number" }, letter: { type: "string", enum: ["A", "B", "C", "D"] }, note: { type: "string" } } } } } },
  },
);

phase("Keep");
const solverAnswers = new Map((solved?.answers ?? []).map((answer) => [answer.number, answer]));
const agreed = written.questions.filter((question, index) => {
  const answer = solverAnswers.get(index + 1);
  const letter = String(answer?.letter ?? "").trim().toUpperCase();
  return answer && letter === String(question.answer).trim().toUpperCase() && !/two answers|no answer/i.test(answer.note || "");
});
if (agreed.length === 0) throw new Error("No question passed the blind solve. Run again or change the level.");
log(`${agreed.length} of ${written.questions.length} questions kept after the blind solve`);
const saved = await agent(
  `Run ${tools} qudurat_question_check with these questions and fix only format problems it reports, without changing any answer. Then write ${workdir}/practice-${input.section}.md: each question, its options, then a hidden answer section at the end with the letters and the Arabic explanations. Questions: ${JSON.stringify(agreed)}`,
  { label: "save", phase: "Keep", schema: { type: "object", required: ["path", "kept"], properties: { path: { type: "string" }, kept: { type: "number" } } } },
);
return { ...saved, written: written.questions.length };
