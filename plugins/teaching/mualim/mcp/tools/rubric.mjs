import { listFrom, positiveNumber, wholeNumber, rounded } from "../checks.mjs";

const LEVEL_NAMES = { 3: ["يحتاج دعم", "متمكن", "متميز"], 4: ["مبتدئ", "يقترب", "متمكن", "متميز"], 5: ["ضعيف", "مقبول", "جيد", "جيد جداً", "ممتاز"] };

function rubric(input) {
  const criteria = listFrom(input.criteria, "criteria").map((item) => ({ name: String(item.name || "").trim(), weight: positiveNumber(item.weight, `weight of ${item.name}`) }));
  if (criteria.some((item) => !item.name)) throw new Error("every criterion needs a name");
  const levels = wholeNumber(input.levels ?? 4, "levels", 3);
  if (!LEVEL_NAMES[levels]) throw new Error("levels must be 3, 4 or 5");
  const total = criteria.reduce((sum, item) => sum + item.weight, 0);
  const marks = input.total_marks === undefined ? 100 : positiveNumber(input.total_marks, "total_marks");
  const rows = criteria.map((item) => ({ name: item.name, share: rounded(item.weight / total, 4), marks: rounded((marks * item.weight) / total, 2), describe_each_level: "" }));
  const others = rows.slice(0, -1).reduce((sum, row) => sum + row.marks, 0);
  rows[rows.length - 1].marks = rounded(marks - others, 2);
  return {
    levels: LEVEL_NAMES[levels],
    total_marks: marks,
    criteria: rows,
    note: "Write what the student does at each level, in words a student understands.",
  };
}

export default {
  name: "mualim_rubric",
  description: "Builds a rubric frame: criteria with their share and marks out of the total, and 3, 4 or 5 Arabic level names to describe.",
  inputSchema: {
    type: "object",
    properties: {
      criteria: { type: "array", items: { type: "object", properties: { name: { type: "string" }, weight: { type: "number" } }, required: ["name", "weight"] } },
      levels: { type: "number", enum: [3, 4, 5] },
      total_marks: { type: "number" },
    },
    required: ["criteria"],
  },
  run: rubric,
};
