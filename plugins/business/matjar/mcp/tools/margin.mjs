import { positiveNumber, notNegative, shareFrom, rounded } from "../checks.mjs";

function margin(input) {
  const price = positiveNumber(input.price, "price");
  const cost = notNegative(input.product_cost, "product_cost");
  const shipping = notNegative(input.shipping_cost ?? 0, "shipping_cost");
  const feeRate = shareFrom(input.payment_fee_rate ?? 0, "payment_fee_rate");
  const discount = shareFrom(input.discount_rate ?? 0, "discount_rate");
  const returns = shareFrom(input.return_rate ?? 0, "return_rate");
  const target = shareFrom(input.target_margin ?? 0.2, "target_margin");
  const paid = price * (1 - discount);
  const fees = paid * feeRate;
  const profit = (paid - cost - shipping - fees) * (1 - returns) - shipping * returns;
  const keepShare = (1 - discount) * ((1 - feeRate) * (1 - returns) - target);
  const lowestPrice = keepShare > 0 ? (cost * (1 - returns) + shipping) / keepShare : null;
  return {
    customer_pays: rounded(paid),
    profit_per_order: rounded(profit),
    margin: rounded(profit / paid, 4),
    lowest_price_for_target: lowestPrice === null ? null : rounded(lowestPrice),
    verdict: profit <= 0 ? "this price loses money on every order" : profit / paid < target ? "profitable but under the target margin" : "meets the target margin",
    note: "Prices are taken as entered. Check whether VAT is included in your price on zatca.gov.sa and in your store settings.",
  };
}

export default {
  name: "matjar_margin",
  description: "Profit per order after cost, shipping, payment fees, discount and returns, plus the lowest price that keeps the target margin.",
  inputSchema: {
    type: "object",
    properties: {
      price: { type: "number" },
      product_cost: { type: "number" },
      shipping_cost: { type: "number" },
      payment_fee_rate: { type: "number", description: "0 to 1" },
      discount_rate: { type: "number", description: "0 to 1" },
      return_rate: { type: "number", description: "0 to 1, share of orders returned" },
      target_margin: { type: "number", description: "0 to 1, default 0.2" },
    },
    required: ["price", "product_cost"],
  },
  run: margin,
};
