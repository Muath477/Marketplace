---
name: bayan-data-intake
description: "Profiles a CSV: columns, types, missing values, duplicates, ranges, and the questions it can and cannot answer. Use for: وش في الملف, افحص البيانات, data profile."
---

# Data intake

1. Run `bayan_profile` on the file.
2. Write `profile.md`: rows, columns, a table of columns (type, missing, unique, range or top values), duplicates.
3. List three problems that would mislead an analysis (empty columns, numbers stored as text, mixed date formats, duplicates).
4. List the questions this data can answer and the ones it cannot.
5. Ask him which decision he wants to make, in one question.

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
