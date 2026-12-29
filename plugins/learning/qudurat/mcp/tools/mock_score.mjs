import { listFrom, rounded } from "../checks.mjs";

function mockScore(input) {
  const answers = listFrom(input.answers, "answers");
  const bySection = new Map();
  for (const answer of answers) {
    const section = String(answer.section || "unknown");
    if (!bySection.has(section)) bySection.set(section, { right: 0, total: 0 });
    const tally = bySection.get(section);
    tally.total += 1;
    if (answer.correct === true) tally.right += 1;
  }
  const sections = [...bySection.entries()].map(([section, tally]) => ({ section, right: tally.right, total: tally.total, percent: rounded((tally.right / tally.total) * 100, 1) }));
  sections.sort((first, second) => first.percent - second.percent);
  const right = sections.reduce((sum, item) => sum + item.right, 0);
  return {
    percent_right: rounded((right / answers.length) * 100, 1),
    right,
    total: answers.length,
    sections,
    weakest: sections.slice(0, 2).map((item) => item.section),
    note: "This is the share of right answers, not the official score, which ETEC scales.",
  };
}

export default {
  name: "qudurat_mock_score",
  description: "Scores a practice test: share right overall and per section, weakest sections first. Not the official scaled score.",
  inputSchema: {
    type: "object",
    properties: {
      answers: {
        type: "array",
        items: { type: "object", properties: { section: { type: "string" }, correct: { type: "boolean" } }, required: ["section", "correct"] },
      },
    },
    required: ["answers"],
  },
  run: mockScore,
};
