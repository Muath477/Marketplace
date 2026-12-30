---
name: bayan-data-story
description: "Writes the findings in simple Arabic: the answer first, at most five findings, what to do, and the data limits. Use for: اكتب النتائج, تقرير البيانات, data report."
---

# Data story

1. Use only numbers recomputed in this session.
2. Write `findings.md`: the answer in one line; up to five findings, each with its number, chart and action; then the limits.
3. To choose the leading three findings, run room `insight-room` following `../../../plugins/data/bayan/references/team-protocol.md`.
4. Offer the next form in one line: a deck through `$presentation` or a dashboard artifact.

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
