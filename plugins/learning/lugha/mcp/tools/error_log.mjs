import { listFrom } from "../checks.mjs";

const DRILLS = {
  articles: "a / an / the gap-fill with nouns from his own writing",
  "verb-to-be": "add the missing is / are / am: Arabic has no verb in 'he tall'",
  "word-order": "reorder words: adjective before the noun (a big house), not after",
  prepositions: "choose in / on / at with time and place",
  tense: "rewrite past events with the past simple",
  plurals: "regular and irregular plurals, and no plural adjectives",
  "p-b": "minimal pairs: pen / ben, cap / cab, read aloud",
  "v-f": "minimal pairs: van / fan, very / fairy",
  spelling: "write the word three times, then use it in a sentence",
  "capital-letters": "fix sentences with no capital at the start or for names",
};

function errorLog(input) {
  const errors = listFrom(input.errors, "errors");
  const counts = new Map();
  for (const error of errors) {
    const type = String(error.type || "other").trim().toLowerCase();
    counts.set(type, (counts.get(type) || 0) + 1);
  }
  const ranked = [...counts.entries()].sort((first, second) => second[1] - first[1]);
  const top = ranked.slice(0, 3).map(([type, count]) => ({ type, count, drill: DRILLS[type] ?? "ten short sentences that use this pattern correctly" }));
  return { total: errors.length, by_type: Object.fromEntries(ranked), top_three: top, known_types: Object.keys(DRILLS) };
}

export default {
  name: "lugha_error_log",
  description: "Counts a learner's mistakes by type (articles, verb to be, word order, prepositions, tense, plurals, p/b, v/f, spelling, capitals) and gives the drill for the top three.",
  inputSchema: {
    type: "object",
    properties: {
      errors: {
        type: "array",
        items: { type: "object", properties: { type: { type: "string" }, example: { type: "string" } }, required: ["type"] },
      },
    },
    required: ["errors"],
  },
  run: errorLog,
};
