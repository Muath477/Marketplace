import { positiveNumber, shareFrom, numberFrom, rounded } from "../checks.mjs";

function funnelMath(input) {
  const sales = positiveNumber(input.target_sales, "target_sales");
  const saleRate = shareFrom(input.lead_to_sale, "lead_to_sale");
  const leadRate = shareFrom(input.click_to_lead, "click_to_lead");
  const clickRate = shareFrom(input.view_to_click, "view_to_click");
  if (saleRate === 0 || leadRate === 0 || clickRate === 0) throw new Error("rates must be more than 0");
  const leads = Math.ceil(rounded(sales / saleRate, 6));
  const clicks = Math.ceil(rounded(leads / leadRate, 6));
  const views = Math.ceil(rounded(clicks / clickRate, 6));
  const result = { target_sales: sales, leads_needed: leads, clicks_needed: clicks, views_needed: views };
  if (input.cost_per_1000_views !== undefined) {
    const cpm = numberFrom(input.cost_per_1000_views, "cost_per_1000_views");
    result.media_budget_needed = Math.round((views / 1000) * cpm);
    result.cost_per_sale = Math.round(result.media_budget_needed / sales);
  }
  return result;
}

export default {
  name: "taswiq_funnel_math",
  description: "Works backwards from a sales target: leads, clicks and views needed from three rates, and the media budget when the cost per 1000 views is known.",
  inputSchema: {
    type: "object",
    properties: {
      target_sales: { type: "number" },
      lead_to_sale: { type: "number", description: "0 to 1" },
      click_to_lead: { type: "number", description: "0 to 1" },
      view_to_click: { type: "number", description: "0 to 1" },
      cost_per_1000_views: { type: "number" },
    },
    required: ["target_sales", "lead_to_sale", "click_to_lead", "view_to_click"],
  },
  run: funnelMath,
};
