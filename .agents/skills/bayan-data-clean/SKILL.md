---
name: bayan-data-clean
description: "Cleans a copy of the data and logs every change: types, dates, duplicates, spelling of Arabic categories. Use for: نظف البيانات, رتب الملف, clean data."
---

# Data clean

## Steps

1. Read `profile.md`; run `$bayan-data-intake` first if it is missing.
2. Write the plan before changing anything: each fix, the rows it touches, why. Show it and wait for his yes.
3. Clean with a short Python script into `clean.csv`. Typical fixes: numbers stored as text, Arabic-Indic digits, mixed date formats, trailing spaces, the same category spelled several ways (أ/ا/إ, ة/ه, ى/ي).
4. Flag outliers with `bayan_outliers`; never delete them without his word.
5. Write `clean-log.md`: each fix, rows changed, before and after examples. Run `bayan_profile` on `clean.csv` and compare.

## Rules

- Never overwrite the original file.
- Duplicates are removed only when every column matches, unless he says otherwise.

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
