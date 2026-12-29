import { positiveNumber, notNegative, shareFrom, listFrom, rounded } from "../checks.mjs";

function budgetSplit(input) {
  const total = positiveNumber(input.total, "total");
  const reserveShare = shareFrom(input.test_reserve ?? 0.2, "test_reserve");
  const channels = listFrom(input.channels, "channels").map((channel) => ({
    name: channel.name,
    weight: positiveNumber(channel.weight, `weight of ${channel.name}`),
    minimum: notNegative(channel.minimum ?? 0, `minimum of ${channel.name}`),
  }));
  const reserve = total * reserveShare;
  const spendable = total - reserve;
  const minimums = channels.reduce((sum, channel) => sum + channel.minimum, 0);
  if (minimums > spendable) throw new Error(`channel minimums (${minimums}) are more than the money left after the reserve (${rounded(spendable)})`);
  const weights = channels.reduce((sum, channel) => sum + channel.weight, 0);
  const free = spendable - minimums;
  const plan = channels.map((channel) => {
    const amount = channel.minimum + (free * channel.weight) / weights;
    return { channel: channel.name, amount: rounded(amount), share: rounded(amount / total, 4) };
  });
  return { total, test_reserve: rounded(reserve), plan, note: "Move the reserve to the channel that wins the first week's test." };
}

export default {
  name: "taswiq_budget_split",
  description: "Splits a campaign budget across channels by weight, respects each channel's minimum, and keeps a test reserve.",
  inputSchema: {
    type: "object",
    properties: {
      total: { type: "number" },
      test_reserve: { type: "number", description: "0 to 1, default 0.2" },
      channels: {
        type: "array",
        items: {
          type: "object",
          properties: { name: { type: "string" }, weight: { type: "number" }, minimum: { type: "number" } },
          required: ["name", "weight"],
        },
      },
    },
    required: ["total", "channels"],
  },
  run: budgetSplit,
};
