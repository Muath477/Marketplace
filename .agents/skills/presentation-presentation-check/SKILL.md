---
name: presentation-presentation-check
description: "Step 5: measures the slides in a browser: overflow, contrast, type size. Use for: افحص العرض, جاهز للتقديم؟, التباين, deck check, why does the check fail."
---

# Presentation check

Stage 5. Input: `deck.html`. Output: `check-report.json` with zero blockers, newer than the deck.

## Steps

1. Run `python3 ../../../plugins/content/presentation/scripts/deck_check.py decks/<slug>/deck.html`. It opens the deck in a real browser, measures every slide and writes `check-report.json`.
2. Read the findings. Blockers must be fixed; warnings are fixed unless there is a reason to keep them, written in `review.md` later.
3. Fix in `deck.json`, rebuild with `python3 ../../../plugins/content/presentation/scripts/deck_build.py build`, check again. Repeat. After 3 rounds with the same blocker, stop and ask Muath.
4. Run `python3 ../../../plugins/content/presentation/scripts/deck_flow.py done decks/<slug> check`. It refuses while any blocker remains or when the report is older than the deck.

## What it checks

| Group | Rules |
|---|---|
| Fit | Content taller or wider than the slide, text off the slide, text closer than 36px to the edge |
| Size | Title 36px, body 24px, fine print 16px, code 20px, chart text 20px, QR at least 180px |
| Contrast | Measured against the actual background pixels, including over images and scrims |
| Density | Warn above 45 words, blocker above 70; bullets and bullet length; code lines |
| Titles | Action titles, generic titles, too long, duplicated |
| Images | Missing or broken file, missing alt text |
| QR | Decoded from the rendered slide and compared with the URL |
| Arabic | Direction, Latin punctuation in Arabic lines, mixed digit styles |
| Structure | First slide title, last slide closing, variety, bullet share |
| Timing | Slide count and spoken length of the notes against the minutes |
| Content | Placeholders, sources on charts and numbers |

## Rules

- Never lower a threshold to pass. Fix the slide.
- The checker is a floor, not a verdict. Passing it means nothing is broken; the review stage decides whether it is good.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
