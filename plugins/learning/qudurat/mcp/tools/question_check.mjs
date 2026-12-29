import { listFrom } from "../checks.mjs";

const LETTERS = ["A", "B", "C", "D"];

function problemsOf(question, position) {
  const problems = [];
  const label = `question ${position + 1}`;
  if (!question.stem || !String(question.stem).trim()) problems.push(`${label}: empty stem`);
  const options = Array.isArray(question.options) ? question.options.map((option) => String(option).trim()) : [];
  if (options.length !== 4) problems.push(`${label}: needs exactly 4 options`);
  if (new Set(options).size !== options.length) problems.push(`${label}: two options are the same`);
  if (options.some((option) => option === "")) problems.push(`${label}: an empty option`);
  if (!LETTERS.includes(question.answer)) problems.push(`${label}: answer must be A, B, C or D`);
  return problems;
}

function letterSpread(questions) {
  const counts = Object.fromEntries(LETTERS.map((letter) => [letter, 0]));
  for (const question of questions) if (LETTERS.includes(question.answer)) counts[question.answer] += 1;
  return counts;
}

function questionCheck(input) {
  const questions = listFrom(input.questions, "questions");
  const problems = questions.flatMap(problemsOf);
  const stems = questions.map((question) => String(question.stem || "").trim());
  const repeated = stems.filter((stem, index) => stem && stems.indexOf(stem) !== index);
  for (const stem of new Set(repeated)) problems.push(`repeated stem: ${stem.slice(0, 60)}`);
  const spread = letterSpread(questions);
  const warnings = [];
  if (questions.length >= 8) {
    for (const [letter, count] of Object.entries(spread)) {
      if (count / questions.length > 0.4) warnings.push(`${count} of ${questions.length} answers are ${letter}; spread them`);
    }
  }
  return { questions: questions.length, ok: problems.length === 0, problems, warnings, answer_spread: spread };
}

export default {
  name: "qudurat_question_check",
  description: "Checks multiple-choice questions before anyone sees them: four distinct options, a valid answer letter, no repeated stems, and answers spread across A to D.",
  inputSchema: {
    type: "object",
    properties: {
      questions: {
        type: "array",
        items: {
          type: "object",
          properties: {
            stem: { type: "string" },
            options: { type: "array", items: { type: "string" } },
            answer: { type: "string", enum: ["A", "B", "C", "D"] },
          },
          required: ["stem", "options", "answer"],
        },
      },
    },
    required: ["questions"],
  },
  run: questionCheck,
};
