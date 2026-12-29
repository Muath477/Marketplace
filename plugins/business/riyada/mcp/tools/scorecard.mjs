import { numberFrom } from "../checks.mjs";

const CRITERIA = [
  "problem_pain",
  "customer_reach",
  "willingness_to_pay",
  "competition_gap",
  "founder_fit",
  "mvp_in_weeks",
  "unit_economics",
  "regulation_clear",
  "growth_channel",
  "evidence_strength",
];
const MUST_NOT_BE_ZERO = ["problem_pain", "willingness_to_pay"];

function verdictFor(total, blockers) {
  if (blockers.length > 0) return "rework";
  if (total >= 38) return "go";
  if (total >= 28) return "test first";
  return "rework";
}

function scorecard(input) {
  const scores = input.scores || {};
  const missing = CRITERIA.filter((name) => scores[name] === undefined);
  if (missing.length > 0) throw new Error(`missing scores: ${missing.join(", ")}`);
  const checked = CRITERIA.map((name) => {
    const score = numberFrom(scores[name], name);
    if (score < 0 || score > 5) throw new Error(`${name} must be 0 to 5`);
    return { name, score };
  });
  const total = checked.reduce((sum, item) => sum + item.score, 0);
  const blockers = checked.filter((item) => MUST_NOT_BE_ZERO.includes(item.name) && item.score === 0).map((item) => item.name);
  const weakest = [...checked].sort((first, second) => first.score - second.score).slice(0, 3);
  return { total, out_of: 50, verdict: verdictFor(total, blockers), blockers, weakest };
}

export default {
  name: "riyada_scorecard",
  description: "Scores an idea out of 50 on ten criteria (0 to 5 each), names the three weakest and gives go, test first or rework.",
  inputSchema: {
    type: "object",
    properties: {
      scores: { type: "object", description: `0 to 5 for each of: ${CRITERIA.join(", ")}` },
    },
    required: ["scores"],
  },
  run: scorecard,
};
