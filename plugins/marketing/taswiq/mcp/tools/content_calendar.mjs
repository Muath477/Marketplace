import { wholeNumber, listFrom } from "../checks.mjs";

const DAY_NAMES = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const SAUDI_WEEKEND = [5, 6];

function spreadDays(postsPerWeek) {
  const step = 7 / postsPerWeek;
  return Array.from({ length: postsPerWeek }, (_, index) => Math.floor(index * step));
}

function contentCalendar(input) {
  const start = new Date(`${input.start_date}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || start.toISOString().slice(0, 10) !== input.start_date) throw new Error("start_date must be a real date as YYYY-MM-DD");
  const days = Math.min(wholeNumber(input.days ?? 28, "days"), 92);
  const channels = listFrom(input.channels, "channels");
  const slots = [];
  for (const channel of channels) {
    const perWeek = Math.min(wholeNumber(channel.posts_per_week, `posts_per_week of ${channel.name}`), 7);
    const offsets = spreadDays(perWeek);
    for (let week = 0; week * 7 < days; week += 1) {
      for (const offset of offsets) {
        const dayNumber = week * 7 + offset;
        if (dayNumber >= days) continue;
        const date = new Date(start.getTime() + dayNumber * 86400000);
        const weekday = date.getUTCDay();
        slots.push({ date: date.toISOString().slice(0, 10), day: DAY_NAMES[weekday], weekend: SAUDI_WEEKEND.includes(weekday), channel: channel.name, topic: "" });
      }
    }
  }
  slots.sort((first, second) => first.date.localeCompare(second.date) || first.channel.localeCompare(second.channel));
  return { days, posts: slots.length, slots, note: "Fill each topic from the plan. Check national days and seasons for these dates before posting." };
}

export default {
  name: "taswiq_content_calendar",
  description: "Builds an empty posting calendar from a start date, a number of days and posts per week per channel, with Arabic day names and the Saudi weekend (Friday, Saturday) marked.",
  inputSchema: {
    type: "object",
    properties: {
      start_date: { type: "string" },
      days: { type: "number" },
      channels: {
        type: "array",
        items: { type: "object", properties: { name: { type: "string" }, posts_per_week: { type: "number" } }, required: ["name", "posts_per_week"] },
      },
    },
    required: ["start_date", "channels"],
  },
  run: contentCalendar,
};
