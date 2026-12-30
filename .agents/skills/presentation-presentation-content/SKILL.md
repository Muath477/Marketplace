---
name: presentation-presentation-content
description: "Step 3: writes the slides from the approved storyline. Use for: اكتب الشرائح, محتوى العرض, اكتب deck.json, write the slides, fill the deck."
---

# Presentation content

Stage 3. Input: approved `brief.md` and `storyline.md`. Output: `deck.json` and `sources.md`.

## Steps

1. `python3 ../../../plugins/content/presentation/scripts/deck_build.py init decks/<slug> --lang <ar|en> --minutes <M> --theme <theme>` creates `deck.json`. Do not run it if the file exists.
2. Fill `slides` in storyline order, one slide per row. The fields per layout are in `../../../plugins/content/presentation/references/spec-reference.md`.
3. Write each slide to the limits in `../../../plugins/content/presentation/references/slide-rules.md`: action title, at most 6 points, at most 18 words a point, at most 45 words in all.
4. Facts: take them only from the brief, his material and `sources.md`. For anything marked `need`, load `$presentation-presentation-research`.
5. Add `source` to every `chart`, `big-number`, `table` and `quote` slide.
6. Notes: load `$presentation-presentation-notes` and fill `notes` for every slide that needs them.
7. Arabic: load `$presentation-presentation-arabic` and apply its rules to every line.
8. Run `python3 ../../../plugins/content/presentation/scripts/deck_build.py validate decks/<slug>/deck.json` and fix what it reports.
9. Write `sources.md` (see `presentation-research`). A deck with no outside facts still has the file, saying so.

## Rules

- Same count and order as `storyline.md`. If a slide must be added or dropped, go back to him; do not decide alone.
- A bullet is a phrase, not a sentence. Move the sentence to the notes.
- Numbers are written once on the slide and said in the notes; do not repeat them in three places.
- No placeholder text, no "TBD", no invented names. A missing fact stops the stage until he gives it.
- Do not use an emoji, a decorative symbol or an image the storyline did not ask for.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
