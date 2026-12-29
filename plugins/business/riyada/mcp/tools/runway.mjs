import { numberFrom, positiveNumber, notNegative, wholeNumber, rounded } from "../checks.mjs";

function runway(input) {
  let cash = positiveNumber(input.cash, "cash");
  const costs = positiveNumber(input.monthly_costs, "monthly_costs");
  let revenue = notNegative(input.monthly_revenue ?? 0, "monthly_revenue");
  const growth = numberFrom(input.revenue_growth ?? 0, "revenue_growth");
  if (growth < -1) throw new Error("revenue_growth cannot be below -1");
  const lastMonth = Math.min(wholeNumber(input.months_max ?? 60, "months_max"), 120);
  let breakEvenMonth = null;
  for (let month = 1; month <= lastMonth; month += 1) {
    cash += revenue - costs;
    if (breakEvenMonth === null && revenue >= costs) breakEvenMonth = month;
    if (cash < 0) return { months_of_cash: month - 1, break_even_month: breakEvenMonth, cash_at_end: rounded(cash) };
    revenue *= 1 + growth;
  }
  return { months_of_cash: `${lastMonth}+`, break_even_month: breakEvenMonth, cash_at_end: rounded(cash) };
}

export default {
  name: "riyada_runway",
  description: "Months of cash left, month by month, with optional monthly revenue growth, and the month revenue first covers costs.",
  inputSchema: {
    type: "object",
    properties: {
      cash: { type: "number" },
      monthly_costs: { type: "number" },
      monthly_revenue: { type: "number" },
      revenue_growth: { type: "number", description: "monthly growth, 0.05 means 5%" },
      months_max: { type: "number" },
    },
    required: ["cash", "monthly_costs"],
  },
  run: runway,
};
