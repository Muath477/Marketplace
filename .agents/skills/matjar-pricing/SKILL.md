---
name: matjar-pricing
description: "Checks whether a price makes money after cost, shipping, fees, discount and returns, and gives the lowest safe price. Use for: التسعير, كم أسعر, هل أربح, pricing."
---

# Pricing

1. Ask for price, cost, shipping, the payment fee rate and the return rate, and whether the price includes VAT. If it does, enter it without VAT (check the current rate on zatca.gov.sa) and show the tool's note. Mark guesses.
2. Run `matjar_margin` with his target margin (default 20%).
3. Say the answer first: profit per order and whether it meets the target, then the lowest safe price.

## On Codex and Gemini CLI

This skill comes from the `matjar` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/matjar/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/matjar/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
