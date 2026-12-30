# Source tiers

Every ledger row carries one tier. Higher tiers win when sources disagree.

| Tier | Source | Weight |
|---|---|---|
| 1 | Official docs, the product's own site, the repo itself (code, releases, license), standards, government and regulator pages, peer-reviewed papers | Can stand alone for a fact about that subject |
| 2 | Established news outlets, vendor engineering blogs, conference talks, well-maintained third-party docs | Needs one more independent source for a critical claim |
| 3 | Technical blogs, Q and A sites, tutorials, issue and discussion threads | Useful for how things behave in practice; corroborate |
| 4 | Social posts, forum threads, reviews, comments | Sentiment and leads only; never the sole source of a fact |

## Independence

Two sources are independent only when neither copies the other. A news article quoting a press release and the press release count as one. Two reviews of the same product page count as one.

## Confidence

- High: a tier 1 source, or two independent tier 2 to 3 sources, read directly.
- Medium: one tier 2 source, or two sources that are not clearly independent.
- Low: a single tier 3 or 4 source, a snippet that was not fetched, or sources that conflict.

## Ledger row

`sources.md`, one row per claim: claim, URL or repo path, tier, date read, how it was read (fetched page, API, search snippet), confidence.
