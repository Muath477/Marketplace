import { listFrom, positiveNumber, wholeNumber, rounded } from "../checks.mjs";

function gradeFor(student, criteria, levels) {
  let earned = 0;
  for (const item of criteria) {
    const level = wholeNumber(student.levels?.[item.name], `${item.name} for ${student.id}`, 1);
    if (level < 1 || level > levels) throw new Error(`${item.name} for ${student.id} must be 1 to ${levels}`);
    earned += item.marks * (level / levels);
  }
  return rounded(earned, 2);
}

function gradeCalc(input) {
  const criteria = listFrom(input.criteria, "criteria").map((item) => ({ name: item.name, marks: positiveNumber(item.marks, `marks of ${item.name}`) }));
  const levels = wholeNumber(input.levels ?? 4, "levels", 3);
  const students = listFrom(input.students, "students");
  const total = criteria.reduce((sum, item) => sum + item.marks, 0);
  const rows = students.map((student) => ({ id: student.id, mark: gradeFor(student, criteria, levels), out_of: total }));
  const marks = rows.map((row) => row.mark);
  const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
  return { rows, class_average: rounded(average, 2), highest: Math.max(...marks), lowest: Math.min(...marks), note: "Use first names or numbers as ids, not full names." };
}

export default {
  name: "mualim_grade_calc",
  description: "Turns rubric levels per student into marks, with the class average, highest and lowest. Use student numbers or first names as ids.",
  inputSchema: {
    type: "object",
    properties: {
      levels: { type: "number" },
      criteria: { type: "array", items: { type: "object", properties: { name: { type: "string" }, marks: { type: "number" } }, required: ["name", "marks"] } },
      students: { type: "array", items: { type: "object", properties: { id: { type: "string" }, levels: { type: "object" } }, required: ["id", "levels"] } },
    },
    required: ["criteria", "students"],
  },
  run: gradeCalc,
};
