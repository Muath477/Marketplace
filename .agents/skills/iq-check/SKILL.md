---
name: iq-check
description: "Measures a finished study page in a real browser before he reads it. Use for: افحص الصفحة, شيك على الدليل, جاهزة؟, check the page, verify the guide."
---

# check

Nothing is handed over on the strength of how it looks in the source. Measure it.

## Run it

```
python3 ../../../plugins/learning/iq/scripts/check_page.py iq-notes/<slug>/index.html
```

It opens the page in a headless browser at 390px and 1440px, in light and dark, and reports:

- text outside its SVG viewBox, text over text, and text wider than its box
- Arabic smaller than 13px, and letter spacing on Arabic
- horizontal page scroll
- console errors
- links that do not resolve

It exits 1 when it found something that must be fixed, 0 when the page is clean.

## Then check by reading, not by script

- Every number, date and version on the page: does its source in `sources.json` actually say it? Open the link and look. A number that no longer matches its page is corrected or removed.
- Every section: does its الزبدة line answer the section's question on its own?
- The drawings: does each one say something the paragraph beside it does not?
- The resources section: is it last, and does every link open?
- The page: any task, exercise, quiz or filler phrase that slipped in? Remove it.

## Report

Tell him in a few lines what was checked, what was fixed, and anything the sources disagreed about. If something could not be verified, say so plainly instead of leaving it on the page as if it were settled.

## On Codex and Gemini CLI

This skill comes from the `iq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
