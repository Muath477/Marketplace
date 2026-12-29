import { numberFrom } from "../checks.mjs";

const PARTS = ["reading", "listening", "grammar", "vocabulary"];
const BANDS = [
  [85, "B2 or higher"],
  [70, "B1"],
  [50, "A2"],
  [25, "A1"],
  [0, "starter: letters and first words"],
];

function levelEstimate(input) {
  const scores = input.scores || {};
  const given = PARTS.filter((part) => scores[part] !== undefined).map((part) => {
    const score = numberFrom(scores[part], part);
    if (score < 0 || score > 100) throw new Error(`${part} must be 0 to 100`);
    return { part, score };
  });
  if (given.length < 2) throw new Error(`give at least two of: ${PARTS.join(", ")}, each 0 to 100`);
  const average = Math.round(given.reduce((sum, item) => sum + item.score, 0) / given.length);
  const band = BANDS.find(([floor]) => average >= floor)[1];
  const weakest = [...given].sort((first, second) => first.score - second.score)[0].part;
  return { average, rough_level: band, weakest_part: weakest, note: "A rough estimate from a short check, not a certified CEFR or STEP result." };
}

export default {
  name: "lugha_level_estimate",
  description: "Turns 0 to 100 scores from a short check (reading, listening, grammar, vocabulary) into a rough level from starter to B2 and names the weakest part.",
  inputSchema: {
    type: "object",
    properties: { scores: { type: "object", description: "0 to 100 for any of reading, listening, grammar, vocabulary" } },
    required: ["scores"],
  },
  run: levelEstimate,
};
