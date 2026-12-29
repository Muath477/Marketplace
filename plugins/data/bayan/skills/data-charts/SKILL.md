---
name: data-charts
description: "Draws clear Arabic charts, one message each, from checked numbers. Use for: ارسم البيانات, رسم بياني, chart, visualize."
---

# Data charts

1. Read `${CLAUDE_PLUGIN_ROOT}/references/chart-rules.md`. When the `dataviz` skill is in the session, read it too.
2. For each finding, pick the chart and write its title as the message.
3. Build with matplotlib (Arabic shaped with `arabic_reshaper` and `python-bidi` when needed) or an HTML chart, into `charts/`.
4. Open each image and check: the Arabic is joined and right to left, labels are readable, the highlight is on the right point.
5. For a choice between chart types, run room `chart-room` following `${CLAUDE_PLUGIN_ROOT}/references/team-protocol.md`.
