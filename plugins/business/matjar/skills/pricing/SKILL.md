---
name: pricing
description: "Checks whether a price makes money after cost, shipping, fees, discount and returns, and gives the lowest safe price. Use for: التسعير, كم أسعر, هل أربح, pricing."
---

# Pricing

1. Ask for price, cost, shipping, the payment fee rate and the return rate, and whether the price includes VAT. If it does, enter it without VAT (check the current rate on zatca.gov.sa) and show the tool's note. Mark guesses.
2. Run `matjar_margin` with his target margin (default 20%).
3. Say the answer first: profit per order and whether it meets the target, then the lowest safe price.
