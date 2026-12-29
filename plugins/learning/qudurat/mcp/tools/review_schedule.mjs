import { listFrom, wholeNumber } from "../checks.mjs";

const DAY = 86400000;

function dateFrom(text, label) {
  const date = new Date(`${text}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text) {
    throw new Error(`${label} must be a real date as YYYY-MM-DD`);
  }
  return date;
}

function nextInterval(item) {
  const last = item.interval_days === undefined ? 1 : wholeNumber(item.interval_days, `interval_days of ${item.id}`);
  if (item.result === "right") return Math.min(last * 2, 60);
  if (item.result === "wrong") return 1;
  throw new Error(`result of ${item.id} must be right or wrong`);
}

function reviewSchedule(input) {
  const today = dateFrom(input.today, "today");
  const items = listFrom(input.items, "items").map((item) => {
    const interval = nextInterval(item);
    const due = new Date(today.getTime() + interval * DAY).toISOString().slice(0, 10);
    return { id: item.id, interval_days: interval, next_review: due };
  });
  items.sort((first, second) => first.next_review.localeCompare(second.next_review));
  const tomorrow = new Date(today.getTime() + DAY).toISOString().slice(0, 10);
  return { items, due_tomorrow: items.filter((item) => item.next_review === tomorrow).map((item) => item.id), rule: "right doubles the gap up to 60 days, wrong brings it back to 1 day" };
}

export default {
  name: "qudurat_review_schedule",
  description: "Spaced review: after each answer, doubles the gap for a right answer (up to 60 days) or resets it to one day for a wrong one, and lists what is due.",
  inputSchema: {
    type: "object",
    properties: {
      today: { type: "string", description: "YYYY-MM-DD" },
      items: {
        type: "array",
        items: {
          type: "object",
          properties: { id: { type: "string" }, interval_days: { type: "number" }, result: { type: "string", enum: ["right", "wrong"] } },
          required: ["id", "result"],
        },
      },
    },
    required: ["today", "items"],
  },
  run: reviewSchedule,
};
