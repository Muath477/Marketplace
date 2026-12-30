---
name: trends
description: "Looks at real developer portfolios that are live now and counts what they do, so the design follows the market and not a guess. Use for: وش الموجود في السوق, أفضل البورتفوليوهات, ترند, portfolio trends, market research."
---

# Trends

1. Run two `trend-scout` agents in parallel with different angles: one on creative and interactive portfolios, one on simple and fast ones. Each opens at least eight live sites and recent "best portfolios" lists, with the date it opened them.
2. Merge their rows into one table: pattern, how many sites use it, one example link, and whether it fits his goal (job, freelance, open source).
3. End with five patterns to take and three to avoid, each tied to rows in the table.

Patterns that kept showing up in late 2026 lists, to check against fresh rows: a one-sentence headline, two to six projects with one real number each, problem → what I did → what changed, a résumé link on the first screen, a real email link, "Now" and "Uses" sections, and one signature interaction done well. Patterns to avoid: skill bars, tutorial projects shown as one's own, and text hidden inside images.

Start from `${CLAUDE_PLUGIN_ROOT}/references/market-2026.md` (opened 2026-12-29: engineer portfolios, award-level interactive sites, Saudi and Arabic sites, what hiring people say). Re-open the sites before quoting numbers, and add new rows with the date.
