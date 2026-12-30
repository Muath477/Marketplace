---
name: bayan-data-charts
description: "Draws clear Arabic charts, one message each, from checked numbers. Use for: ارسم البيانات, رسم بياني, chart, visualize."
---

# Data charts

1. Read `../../../plugins/data/bayan/references/chart-rules.md`. When the `dataviz` skill is in the session, read it too.
2. For each finding, pick the chart and write its title as the message.
3. Build with matplotlib (Arabic shaped with `arabic_reshaper` and `python-bidi` when needed) or an HTML chart, into `charts/`.
4. Open each image and check: the Arabic is joined and right to left, labels are readable, the highlight is on the right point.
5. For a choice between chart types, run room `chart-room` following `../../../plugins/data/bayan/references/team-protocol.md`.

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
