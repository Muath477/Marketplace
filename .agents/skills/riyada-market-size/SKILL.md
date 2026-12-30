---
name: riyada-market-size
description: "Sizes a market from the bottom up with sources: buyers, price, reachable share, winnable share. Use for: حجم السوق, كم السوق, TAM SAM SOM, market size."
---

# Market size

Bottom-up only: count buyers and multiply by what they pay. A top-down line such as "1% of the Saudi market" is refused.

## Steps

1. Find the number of buyers who have the problem, from an official or published source: GASTAT (stats.gov.sa), a ministry, a company report. Write the link and the year.
2. Find what one buyer pays in a year for the same job today.
3. Estimate the reachable share from his real channels, and the share he can win in two to three years.
4. Run `riyada_market_size` with the four inputs.
5. Write `market.md`: the inputs with links, the result, the tool's warnings and one sentence on what would change the number most.

## Rules

- When a source is older than three years, say so.
- When no source exists, give a range from two guesses and call it an estimate.

## On Codex and Gemini CLI

This skill comes from the `riyada` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/riyada/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/riyada/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
