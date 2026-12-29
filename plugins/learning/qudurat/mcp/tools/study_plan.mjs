import { listFrom, positiveNumber } from "../checks.mjs";

const SECTIONS = {
  qudurat: ["analogy", "sentence completion", "contextual error", "reading", "arithmetic", "geometry", "algebra", "data analysis"],
  tahsili: ["math", "physics", "chemistry", "biology"],
  step: ["reading", "grammar", "listening"],
};
const DAY = 86400000;

function dateFrom(text, label) {
  const date = new Date(`${text}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text) throw new Error(`${label} must be a real date as YYYY-MM-DD`);
  return date;
}

function splitHours(weighted, totalWeight, hours) {
  const split = weighted.map((item) => ({ section: item.section, hours: Math.round((hours * item.weight * 10) / totalWeight) / 10 }));
  const others = split.slice(0, -1).reduce((sum, item) => sum + item.hours, 0);
  split[split.length - 1].hours = Math.round((hours - others) * 10) / 10;
  return split;
}

function weightsFor(sections, weak) {
  return sections.map((section) => ({ section, weight: weak.includes(section) ? 2 : 1 }));
}

function studyPlan(input) {
  if (!Object.hasOwn(SECTIONS, input.exam)) throw new Error("exam must be qudurat, tahsili or step");
  const sections = SECTIONS[input.exam];
  const today = dateFrom(input.today, "today");
  const examDay = dateFrom(input.exam_date, "exam_date");
  if (examDay <= today) throw new Error("exam_date must be after today");
  const weeks = Math.floor((examDay - today) / (7 * DAY));
  if (weeks < 1) throw new Error("the exam is less than a week away: use the exam-day skill instead");
  const hours = positiveNumber(input.hours_per_week, "hours_per_week");
  const weak = Array.isArray(input.weak_sections) ? input.weak_sections : [];
  const unknown = weak.filter((section) => !sections.includes(section));
  if (unknown.length > 0) throw new Error(`unknown sections: ${unknown.join(", ")}; use: ${sections.join(", ")}`);
  const weighted = weightsFor(sections, weak);
  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  const plan = [];
  for (let week = 1; week <= weeks; week += 1) {
    const start = new Date(examDay.getTime() - (weeks - week + 1) * 7 * DAY).toISOString().slice(0, 10);
    if (week === weeks) {
      plan.push({ week, starts: start, focus: "two timed mock tests and review of every mistake", hours });
      continue;
    }
    const split = splitHours(weighted, totalWeight, hours);
    plan.push({ week, starts: start, focus: week % 4 === 0 ? "one timed mock test, then the sections below" : "sections below", split });
  }
  return { exam: input.exam, weeks, weak_sections: weak, plan, note: "Sections follow public guides; check the current format on etec.gov.sa." };
}

export default {
  name: "qudurat_study_plan",
  description: "Builds a weekly plan from today to the exam date: hours per section, double time for weak sections, a mock test every fourth week and in the last week.",
  inputSchema: {
    type: "object",
    properties: {
      exam: { type: "string", enum: ["qudurat", "tahsili", "step"] },
      today: { type: "string" },
      exam_date: { type: "string" },
      hours_per_week: { type: "number" },
      weak_sections: { type: "array", items: { type: "string" } },
    },
    required: ["exam", "today", "exam_date", "hours_per_week"],
  },
  run: studyPlan,
};
