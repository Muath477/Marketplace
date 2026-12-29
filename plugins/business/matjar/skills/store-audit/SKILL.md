---
name: store-audit
description: "Audits the store read-only: product pages, prices against cost, and what customers complain about, with the three fixes to do first. Use for: افحص متجري, ليش ما يبيع, store audit."
---

# Store audit

1. Read products, recent orders and reviews through the connector. Read only.
2. Check pages with `matjar_listing_check` and prices with `matjar_margin`.
3. Group reviews by complaint with counts. Use order totals by product; never copy customer names, phones, emails or addresses.
4. Write `audit.md`: the three fixes with the most money at stake, each with its evidence, then the rest.
