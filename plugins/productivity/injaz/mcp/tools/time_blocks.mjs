import { listFrom, positiveNumber, notNegative } from "../checks.mjs";

function toMinutes(clock, label) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(clock || ""));
  if (!match || Number(match[1]) > 23 || Number(match[2]) > 59) throw new Error(`${label} must be HH:MM`);
  return Number(match[1]) * 60 + Number(match[2]);
}

function toClock(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function freeWindows(dayStart, dayEnd, busy) {
  const windows = [];
  let cursor = dayStart;
  for (const slot of busy) {
    if (slot.start > cursor) windows.push({ start: cursor, end: Math.min(slot.start, dayEnd) });
    cursor = Math.max(cursor, slot.end);
  }
  if (cursor < dayEnd) windows.push({ start: cursor, end: dayEnd });
  return windows.filter((window) => window.end > window.start);
}

function timeBlocks(input) {
  const dayStart = toMinutes(input.day_start ?? "08:00", "day_start");
  const dayEnd = toMinutes(input.day_end ?? "17:00", "day_end");
  if (dayEnd <= dayStart) throw new Error("day_end must be after day_start");
  const buffer = notNegative(input.buffer_minutes ?? 10, "buffer_minutes");
  const longest = positiveNumber(input.focus_max ?? 90, "focus_max");
  const busy = (input.busy || [])
    .map((slot) => ({ title: slot.title, start: toMinutes(slot.start, "busy start") - buffer, end: toMinutes(slot.end, "busy end") + buffer }))
    .sort((first, second) => first.start - second.start);
  const windows = freeWindows(dayStart, dayEnd, busy);
  const waiting = listFrom(input.tasks, "tasks").map((task) => ({ title: task.title, left: positiveNumber(task.minutes, `minutes of ${task.title}`) }));
  const blocks = [];
  for (const window of windows) {
    let cursor = window.start;
    for (const task of waiting) {
      while (task.left > 0 && window.end - cursor >= 15) {
        const length = Math.min(task.left, longest, window.end - cursor);
        blocks.push({ start: toClock(cursor), end: toClock(cursor + length), task: task.title });
        task.left -= length;
        cursor += length + buffer;
      }
    }
  }
  const unplaced = waiting.filter((task) => task.left > 0).map((task) => ({ title: task.title, minutes_left: task.left }));
  return { free_windows: windows.map((window) => ({ start: toClock(window.start), end: toClock(window.end) })), blocks, unplaced };
}

export default {
  name: "injaz_time_blocks",
  description: "Places tasks into the free time between meetings, with buffers and a cap on each focus block, and lists what did not fit.",
  inputSchema: {
    type: "object",
    properties: {
      day_start: { type: "string", description: "HH:MM" },
      day_end: { type: "string", description: "HH:MM" },
      buffer_minutes: { type: "number" },
      focus_max: { type: "number" },
      busy: { type: "array", items: { type: "object", properties: { title: { type: "string" }, start: { type: "string" }, end: { type: "string" } } } },
      tasks: { type: "array", items: { type: "object", properties: { title: { type: "string" }, minutes: { type: "number" } }, required: ["title", "minutes"] } },
    },
    required: ["tasks"],
  },
  run: timeBlocks,
};
