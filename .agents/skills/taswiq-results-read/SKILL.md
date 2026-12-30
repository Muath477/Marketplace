---
name: taswiq-results-read
description: "Reads campaign results against the plan and says what to keep, cut and test next. Use for: النتائج, وش نجح, حلل الحملة, campaign results."
---

# Results read

1. Ask for the numbers per channel and version: views, clicks, sign-ups, sales, spend. For a file, use `$bayan`.
2. Compare each rate with the plan's assumed rate.
3. Write `results.md`: the answer first (keep, cut, move money), then the table, then the next test.

Never call a winner on fewer than 100 clicks per version; say it needs more data.

## On Codex and Gemini CLI

This skill comes from the `taswiq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/marketing/taswiq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/marketing/taswiq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
