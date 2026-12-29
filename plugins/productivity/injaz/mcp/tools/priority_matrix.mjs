import { listFrom, positiveNumber, notNegative } from "../checks.mjs";

const QUADRANTS = {
  "do-now": "urgent and important",
  schedule: "important, not urgent",
  delegate: "urgent, not important",
  drop: "neither",
};

function quadrantOf(task) {
  const urgent = task.urgent === true;
  const important = task.important === true;
  if (urgent && important) return "do-now";
  if (important) return "schedule";
  if (urgent) return "delegate";
  return "drop";
}

function priorityMatrix(input) {
  const tasks = listFrom(input.tasks, "tasks").map((task) => ({ ...task, minutes: positiveNumber(task.minutes ?? 30, `minutes of ${task.title}`) }));
  const available = notNegative(input.available_minutes ?? 360, "available_minutes");
  const groups = { "do-now": [], schedule: [], delegate: [], drop: [] };
  for (const task of tasks) groups[quadrantOf(task)].push(task);
  const placed = new Set();
  let used = 0;
  for (const task of [...groups["do-now"], ...groups.schedule]) {
    if (used + task.minutes > available) continue;
    placed.add(task);
    used += task.minutes;
  }
  const today = [...placed].map((task) => task.title);
  const left = [...groups["do-now"], ...groups.schedule].filter((task) => !placed.has(task)).map((task) => task.title);
  return { quadrants: QUADRANTS, groups, today, minutes_planned: used, does_not_fit_today: left };
}

export default {
  name: "injaz_priority_matrix",
  description: "Sorts tasks into do now, schedule, delegate and drop (urgent and important), then picks what fits in today's free minutes.",
  inputSchema: {
    type: "object",
    properties: {
      available_minutes: { type: "number" },
      tasks: {
        type: "array",
        items: {
          type: "object",
          properties: { title: { type: "string" }, urgent: { type: "boolean" }, important: { type: "boolean" }, minutes: { type: "number" } },
          required: ["title", "urgent", "important"],
        },
      },
    },
    required: ["tasks"],
  },
  run: priorityMatrix,
};
