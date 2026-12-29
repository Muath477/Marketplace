import { positiveNumber, shareFrom, notNegative, rounded } from "../checks.mjs";

function verdictFor(ratio) {
  if (ratio >= 3) return "healthy";
  if (ratio >= 1) return "thin: each customer pays back, with little left for growth";
  return "losing: each customer costs more than they bring";
}

function unitEconomics(input) {
  const price = positiveNumber(input.price_per_month, "price_per_month");
  const margin = shareFrom(input.gross_margin, "gross_margin");
  const churn = shareFrom(input.monthly_churn, "monthly_churn");
  const acquisitionCost = notNegative(input.cac, "cac");
  if (churn === 0) throw new Error("monthly_churn cannot be 0; use your best honest guess");
  const profitPerMonth = price * margin;
  const lifetimeMonths = 1 / churn;
  const lifetimeValue = profitPerMonth * lifetimeMonths;
  const ratio = acquisitionCost > 0 ? lifetimeValue / acquisitionCost : null;
  return {
    gross_profit_per_month: rounded(profitPerMonth),
    lifetime_months: rounded(lifetimeMonths, 1),
    ltv: rounded(lifetimeValue),
    ltv_to_cac: ratio === null ? null : rounded(ratio),
    payback_months: profitPerMonth > 0 ? rounded(acquisitionCost / profitPerMonth, 1) : null,
    verdict: ratio === null ? "cac is 0: name the free channel and test it" : verdictFor(ratio),
  };
}

export default {
  name: "riyada_unit_economics",
  description: "Lifetime value, LTV to CAC and payback months from price, gross margin, monthly churn and acquisition cost.",
  inputSchema: {
    type: "object",
    properties: {
      price_per_month: { type: "number" },
      gross_margin: { type: "number", description: "0 to 1" },
      monthly_churn: { type: "number", description: "0 to 1, share of customers who leave each month" },
      cac: { type: "number", description: "cost to win one customer" },
    },
    required: ["price_per_month", "gross_margin", "monthly_churn", "cac"],
  },
  run: unitEconomics,
};
