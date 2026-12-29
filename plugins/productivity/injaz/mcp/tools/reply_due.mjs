import { listFrom, positiveNumber } from "../checks.mjs";

const WITH_OFFSET = /T\d{2}:\d{2}.*(Z|[+-]\d{2}:?\d{2})$/;

function timeFrom(value, label) {
  const time = new Date(value);
  if (!WITH_OFFSET.test(String(value || "")) || Number.isNaN(time.getTime())) {
    throw new Error(`${label} must be an ISO time with an offset, such as 2026-12-29T09:00:00+03:00`);
  }
  return time;
}

function replyDue(input) {
  const now = timeFrom(input.now, "now");
  const limitHours = positiveNumber(input.reply_within_hours ?? 24, "reply_within_hours");
  const waiting = listFrom(input.emails, "emails").filter((email) => email.needs_reply === true);
  const late = [];
  const soon = [];
  for (const email of waiting) {
    const received = timeFrom(email.received, `received of ${email.subject}`);
    const hoursWaiting = (now - received) / 36e5;
    const row = { subject: email.subject, from: email.from, hours_waiting: Math.round(hoursWaiting * 10) / 10 };
    if (hoursWaiting >= limitHours) late.push(row);
    else if (hoursWaiting >= limitHours * 0.75) soon.push(row);
  }
  late.sort((first, second) => second.hours_waiting - first.hours_waiting);
  return { reply_within_hours: limitHours, late, due_soon: soon, waiting_total: waiting.length };
}

export default {
  name: "injaz_reply_due",
  description: "From emails that need a reply, lists the ones already past his reply time and the ones close to it.",
  inputSchema: {
    type: "object",
    properties: {
      now: { type: "string" },
      reply_within_hours: { type: "number" },
      emails: {
        type: "array",
        items: { type: "object", properties: { subject: { type: "string" }, from: { type: "string" }, received: { type: "string" }, needs_reply: { type: "boolean" } } },
      },
    },
    required: ["now", "emails"],
  },
  run: replyDue,
};
