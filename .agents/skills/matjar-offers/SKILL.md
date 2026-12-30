---
name: matjar-offers
description: "Plans a season offer (White Friday, Ramadan, Eid, national day) and checks no product sells below cost. Use for: عرض, خصم, الجمعة البيضاء, offer."
---

# Offers

1. Ask the season, the products and the discount in mind.
2. Run `matjar_offer_check` with the discount, shipping and payment fee rate; drop products that would lose money or lower the discount.
3. Confirm the season's dates: official dates (Ramadan, Eid, national day) from an official calendar; retail seasons such as White Friday from the store platform's own announcement.
4. For a choice between offers, run room `offer-room` following `../../../plugins/business/matjar/references/team-protocol.md`.
5. Hand the campaign to `$taswiq-campaign-plan`. Create no coupon without his yes.

## On Codex and Gemini CLI

This skill comes from the `matjar` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/matjar/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/matjar/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
