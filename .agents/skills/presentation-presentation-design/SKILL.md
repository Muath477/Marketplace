---
name: presentation-presentation-design
description: "Step 4: builds the slides with a theme and previews them. Use for: صمم الشرائح, غيّر الثيم, الشكل مو حلو, presentation design, change the theme."
---

# Presentation design

Stage 4. Input: `deck.json`. Output: `deck.html`, newer than `deck.json`.

## Steps

1. Pick the theme from `../../../plugins/content/presentation/references/themes.md` unless the brief fixed one. Set it in `deck.json`.
2. Build: `python3 ../../../plugins/content/presentation/scripts/deck_build.py build decks/<slug>/deck.json`.
3. Preview as images: `python3 ../../../plugins/content/presentation/scripts/deck_export.py png decks/<slug>/deck.html`, then look at the slide images with Read. Show him the contact sheet (`deck_export.py sheet`) with SendUserFile (display render) once it looks right to you.
4. Fix by changing the content or the layout in `deck.json`, never by editing `deck.html` and never by shrinking fonts. Common fixes: split a crowded slide, change `bullets` to `compare`, `timeline`, `big-number` or `table`, shorten a title.
5. Rebuild and look again until every slide reads in a few seconds.

## Steer a slide with one word

When he says what feels wrong in one word, apply that word to the named slide only, by changing `deck.json`, then rebuild and look again.

| Word | Change in `deck.json` |
|---|---|
| bolder (أجرأ) | one idea per slide: switch to `big-number`, shorten the title to its core, cut secondary text |
| quieter (أهدأ) | fewer words and fewer bullets; remove the second-level points |
| distill (بسّط) | split a crowded slide or cut it to the one line the storyline needs |
| layout | change `layout` to the one that fits the content (`compare`, `timeline`, `table`) |
| typeset | choose a theme whose type pairing suits the slide, or shorten lines so they break at natural places |

Show the slide before and after. A word that would need a new color, font or decoration is refused: the theme stays.

## Rules

- `deck.html` is always generated. A hand edit is lost on the next build and is outside the scope.
- One theme for the whole deck. No added decoration, gradients, icons or clip art.
- Keyboard navigation (arrows, `F` full screen, `N` notes) is built into `deck.html`.
- Before closing the stage run `python3 ../../../plugins/content/presentation/scripts/deck_flow.py done decks/<slug> design`. It refuses when `deck.html` is older than `deck.json`.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
