import { positiveNumber, shareFrom, rounded } from "../checks.mjs";

function marketSize(input) {
  const buyers = positiveNumber(input.buyers_total, "buyers_total");
  const pricePerYear = positiveNumber(input.price_per_year, "price_per_year");
  const reachableShare = shareFrom(input.reachable_share, "reachable_share");
  const captureShare = shareFrom(input.capture_share, "capture_share");
  const total = buyers * pricePerYear;
  const reachable = total * reachableShare;
  const captured = reachable * captureShare;
  const warnings = [];
  if (captureShare > 0.1) warnings.push("capture_share above 10% needs evidence such as signed customers or a waiting list");
  if (reachableShare > 0.5) warnings.push("reachable_share above 50% is rare for a new company; name the channel that reaches them");
  return {
    tam: rounded(total),
    sam: rounded(reachable),
    som: rounded(captured),
    customers_in_som: Math.round(buyers * reachableShare * captureShare),
    warnings,
  };
}

export default {
  name: "riyada_market_size",
  description: "Bottom-up market size: buyers times yearly price, then the reachable share (SAM) and the share you can win (SOM).",
  inputSchema: {
    type: "object",
    properties: {
      buyers_total: { type: "number", description: "people or companies who have the problem, with a source" },
      price_per_year: { type: "number", description: "what one buyer pays in a year" },
      reachable_share: { type: "number", description: "0 to 1, share your channels can reach" },
      capture_share: { type: "number", description: "0 to 1, share you can win in the first years" },
    },
    required: ["buyers_total", "price_per_year", "reachable_share", "capture_share"],
  },
  run: marketSize,
};
