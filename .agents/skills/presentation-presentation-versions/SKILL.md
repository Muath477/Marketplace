---
name: presentation-presentation-versions
description: "Makes a shorter, translated or restyled version of a deck. Use for: نسخة أقصر, نسخة انجليزي, نسخة بثيم ثاني, handout, shorter version."
---

# Presentation versions

Used after a deck is finished. A version is a new folder; the original stays untouched.

## Steps

1. Copy the folder: `decks/<slug>/` to `decks/<slug>-<version>/`, without `flow.json`, `deck.html`, `check-report.json`, `review.md` and `export/`.
2. Apply the one change he asked for to `deck.json`:

| Version | Change |
|---|---|
| Shorter | Cut the least necessary slides first; keep title, closing and the claim slides; change `minutes`; cut notes to match |
| Longer | Only add what he names; each added slide needs its evidence |
| Other language | Translate every title, point, caption, source label and note; set `lang` and `digits`; load `$presentation-presentation-arabic` for Arabic |
| Other theme | Change `theme` only |
| Handout | Export the notes with `deck_export.py notes` and send the PDF with it |
| One-page summary | A single `statement` or `big-number` deck of one to three slides, only facts already in the deck |

3. Run `deck_flow.py init` on the new folder, then the stages from content onward: build, check, review, export. A theme-only change may skip the review of wording but not the check.

## Rules

- Never rewrite the original. Each version has its own flow.
- A shorter version loses slides, not legibility.
- A translation adds no new facts; the review's scope reviewer compares it with the original.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
