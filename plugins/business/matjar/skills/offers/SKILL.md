---
name: offers
description: "Plans a season offer (White Friday, Ramadan, Eid, national day) and checks no product sells below cost. Use for: عرض, خصم, الجمعة البيضاء, offer."
---

# Offers

1. Ask the season, the products and the discount in mind.
2. Run `matjar_offer_check` with the discount, shipping and payment fee rate; drop products that would lose money or lower the discount.
3. Confirm the season's dates: official dates (Ramadan, Eid, national day) from an official calendar; retail seasons such as White Friday from the store platform's own announcement.
4. For a choice between offers, run room `offer-room` following `${CLAUDE_PLUGIN_ROOT}/references/team-protocol.md`.
5. Hand the campaign to `taswiq:campaign-plan`. Create no coupon without his yes.
