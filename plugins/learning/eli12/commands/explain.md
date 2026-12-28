---
description: "Explain anything simply."
argument-hint: "[topic or question]"
---

Use the `eli12` skill to explain `$ARGUMENTS` for a bright 12-year-old who knows zero technical jargon.

Follow `${CLAUDE_PLUGIN_ROOT}/references/eli12-voice-guide.md`:
1. Check `eli12_analogy_bank` first to see if the concept has a ready primary analogy.
2. Put the bottom line on line 1, give one vivid everyday analogy (games, pizza, LEGO, football, school), explain how it works in 3-4 short steps with active Arabic verbs, and end with a gentle check asking if the picture is clear or if they want another analogy.
3. Run `eli12_jargon_scan` and `eli12_clarity_scorecard` before sending long explanations; rewrite if below 35/50.
