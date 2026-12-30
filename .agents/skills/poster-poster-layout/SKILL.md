---
name: poster-poster-layout
description: "Step 4: builds the poster page and previews it. Use for: رتب البوستر, عدل التصميم, الخط كبير, poster layout, make the headline bigger."
---

# Poster layout

Turn `poster.json` into `poster.html`, look at it, and fix what is wrong. Field meanings are in `../../../plugins/content/poster/references/spec-reference.md`.

## Steps

1. Confirm the preset fits the type: `bold` for one strong message, `editorial` for a text panel beside a visual, `event` for headline plus a details list. Change `layout` if the concept demands it.
2. Make sure `content` matches `copy.md` and `theme` comes from `../../../plugins/content/poster/references/palettes.md` or the brand.
3. Build and preview:
   `python3 ../../../plugins/content/poster/scripts/poster_build.py build posters/<slug>/poster.json`
   `python3 ../../../plugins/content/poster/scripts/poster_export.py preview posters/<slug>/poster.html`
4. Open `export/preview.png` with Read and judge it:
   - Is the first thing seen the headline, the second the date or offer, the third the action?
   - Is there empty space around the headline, or is the poster crowded?
   - Do lines break at natural places? Is any text near the edges?
5. Fix in this order and rebuild after each change:
   1. Shorten the text.
   2. `scale.headline` and `scale.body` (0.8 to 1.3).
   3. `pattern`, `qr_size_units`, fonts.
   4. `layout`.
   5. `custom_css` as a last resort: use `var(--u)` units and logical properties, keep inside the safe area.
6. Stop after six rounds. If it still fails, tell him the trade-off in Arabic and offer two options.
7. Run `poster_flow.py done` when `poster.html` is built and looks right. The next stage checks it mechanically.

## Steer with one word

When he says what feels wrong in one word, apply it by changing `poster.json`, rebuild, and show the preview before and after.

| Word | Change in `poster.json` |
|---|---|
| bolder (أجرأ) | `scale.headline` up (to 1.3 at most), fewer words around it, more empty space |
| quieter (أهدأ) | `scale.headline` and `scale.body` closer together, secondary lines cut, `pattern` removed |
| distill (بسّط) | cut text to the budget: headline, one detail line, one action |
| layout | change `layout` to the preset that fits the type |

A word that would need a second accent colour or another font is refused: one accent, one display font, one body font.

## Rules

- Change `poster.json` and rebuild. Never hand-edit `poster.html`; the next build overwrites it.
- Do not shrink body text below the minimum for the viewing distance to make room; cut words.
- One accent colour. One display font and one body font.
- The preview shows the bleed area. Anything critical inside the outer margin is wrong.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
