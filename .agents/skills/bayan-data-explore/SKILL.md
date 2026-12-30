---
name: bayan-data-explore
description: "Answers his question by group, period or region with pivots he can check. Use for: مين الأعلى, حسب المنطقة, حسب الشهر, explore data."
---

# Data explore

1. Restate his question as one table: rows, value, statistic.
2. Run `bayan_group_summary` (count, sum or mean). For time, group by month with a short script.
3. Give the answer in the first line, then the small table, then one caveat (missing rows, small groups).
4. Propose the next question in one line.

A group with fewer than 20 rows gets a warning beside its number.

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
