import { listFrom, positiveNumber } from "../checks.mjs";

function lessonTiming(input) {
  const total = positiveNumber(input.lesson_minutes ?? 45, "lesson_minutes");
  const parts = listFrom(input.parts, "parts").map((part) => ({ name: part.name, minutes: positiveNumber(part.minutes, `minutes of ${part.name}`) }));
  let clock = 0;
  const timeline = parts.map((part) => {
    const row = { part: part.name, from_minute: clock, to_minute: clock + part.minutes };
    clock += part.minutes;
    return row;
  });
  const left = total - clock;
  return { lesson_minutes: total, planned: clock, timeline, left_over: left, warning: left < 0 ? `the plan runs ${-left} minutes over the lesson` : left > 10 ? "more than 10 minutes unplanned" : "" };
}

export default {
  name: "mualim_lesson_timing",
  description: "Lays the parts of a lesson on a timeline and warns when the plan runs over the lesson time or leaves too much unplanned.",
  inputSchema: {
    type: "object",
    properties: {
      lesson_minutes: { type: "number" },
      parts: { type: "array", items: { type: "object", properties: { name: { type: "string" }, minutes: { type: "number" } }, required: ["name", "minutes"] } },
    },
    required: ["parts"],
  },
  run: lessonTiming,
};
