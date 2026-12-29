import { listFrom, positiveNumber, notNegative, shareFrom, rounded } from "../checks.mjs";

function offerFor(product, discount, shipping, feeRate) {
  const price = positiveNumber(product.price, `price of ${product.name}`);
  const cost = notNegative(product.cost, `cost of ${product.name}`);
  const paid = price * (1 - discount);
  const profit = paid - cost - shipping - paid * feeRate;
  return { name: product.name, sale_price: rounded(paid), profit: rounded(profit), safe: profit >= 0, breaks_even: Math.abs(profit) < 0.01 };
}

function offerCheck(input) {
  const discount = shareFrom(input.discount_rate, "discount_rate");
  const shipping = notNegative(input.shipping_cost ?? 0, "shipping_cost");
  const feeRate = shareFrom(input.payment_fee_rate ?? 0, "payment_fee_rate");
  const products = listFrom(input.products, "products").map((product) => offerFor(product, discount, shipping, feeRate));
  const losing = products.filter((product) => !product.safe).map((product) => product.name);
  return { discount_rate: discount, products, losing_money: losing, advice: losing.length > 0 ? "leave these products out of the offer or lower the discount" : "every product still makes a profit after shipping and fees", note: "Prices are taken as entered; enter them without VAT if your price includes it." };
}

export default {
  name: "matjar_offer_check",
  description: "Before a sale (White Friday, Ramadan, a coupon), shows the sale price and profit of each product after the discount, shipping and payment fees, and lists the ones that would lose money.",
  inputSchema: {
    type: "object",
    properties: {
      discount_rate: { type: "number", description: "0 to 1" },
      shipping_cost: { type: "number", description: "shipping the store pays per order" },
      payment_fee_rate: { type: "number", description: "0 to 1" },
      products: { type: "array", items: { type: "object", properties: { name: { type: "string" }, price: { type: "number" }, cost: { type: "number" } }, required: ["name", "price", "cost"] } },
    },
    required: ["discount_rate", "products"],
  },
  run: offerCheck,
};
