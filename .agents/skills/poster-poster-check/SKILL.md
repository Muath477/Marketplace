---
name: poster-poster-check
description: "Step 5: measures the poster in a browser: size, contrast, type, QR code. Use for: افحص البوستر, جاهز للطباعة؟, التباين, poster check, is this print ready."
---

# Poster check

Run the checker, fix what it finds, run it again. It renders the real page in a browser, so findings are about what will print.

## Steps

1. `python3 ../../../plugins/content/poster/scripts/poster_check.py posters/<slug>/poster.html`
   It prints blockers first, then warnings, and writes `check-report.json`. Exit code 1 means blockers.
2. Fix every blocker with the table below, rebuild with `poster_build.py build`, run the check again. Allow three rounds.
3. Read each warning. Fix it, or keep it and say why in one line in `copy.md`'s notes. Never ignore one silently.
4. When there are zero blockers, run `poster_flow.py done`.

## Fixes

| Rule | Typical cause | Fix |
|---|---|---|
| size | wrong bleed or page size | rebuild; check `size`, `bleed_mm` |
| safe-area | text too close to the edge or content too tall | shorten text, lower `scale.headline`, raise `safe_mm` |
| overflow | more content than the safe area holds | cut words, lower scale, drop the body paragraph |
| overlap | two blocks collide | shorten text, change layout, lower scale |
| type-size | text below the minimum for the viewing distance | enlarge `scale.body`; if it will not fit, cut words; never lower the distance to pass |
| hierarchy | headline too close in size to body | raise `scale.headline` or lower `scale.body` |
| contrast | text on a busy image or weak colours | use a palette from `references/palettes.md`, darken the scrim by choosing a darker `background`, move the image focus |
| image-resolution | image too small for the size | `poster_image.py info`, use a larger source or a smaller size |
| qr | too small or does not decode | raise `qr_size_units`, shorten the URL, keep dark on light |
| arabic | letter-spacing, mixed digits, tight line height, Latin punctuation | follow `$poster-poster-arabic` |
| content | placeholder, missing headline, long headline, two calls to action | fix in `copy.md` and `poster.json` |
| fonts | a family that is not bundled | use Noto Kufi Arabic, IBM Plex Sans Arabic or Amiri |
| bleed | background does not reach the edges | background layer must cover the full page |

## Rules

- Do not weaken a rule or edit the checker to make a poster pass. Change the poster.
- A passing check is not a design review. `poster-review` judges whether the poster works.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
