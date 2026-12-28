---
name: poster-concept
description: "Step 2: three truly different directions for a poster. Use for: اقتراحات تصميم, ثلاث أفكار للبوستر, concept, poster directions."
---

# Poster concept

Show three finished-looking directions, not descriptions. Build them with the real builder so what he picks is what he gets.

## Steps

1. Read `mood.md`, `brief.md` and `market-intel.md`. All three directions keep the feeling he chose, and direction A is the scene he picked: one direction follows what its counts show people now expect, one breaks away from it for a stated reason. Pick methods from `${CLAUDE_PLUGIN_ROOT}/references/creative-methods.md`. Choose the base type from `${CLAUDE_PLUGIN_ROOT}/references/poster-types.md` and the composition ideas under it.
2. Define three directions that differ in at least two of: layout preset, palette, composition (typographic, number first, photo with scrim, pattern field, icon), headline angle. Take palettes from `${CLAUDE_PLUGIN_ROOT}/references/palettes.md`; a brand colour stays as the accent.
3. For each direction run:
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_build.py init posters/<slug>/concepts/a --size <size> --lang <lang> --layout <preset>`
   then fill `poster.json` with the real headline candidate, details and CTA from the brief (never lorem), the theme, pattern and fonts, then
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_build.py build posters/<slug>/concepts/a/poster.json` and
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_export.py preview posters/<slug>/concepts/a/poster.html --width 700`.
   Repeat for `b` and `c`.
4. Look at all three previews with Read. Fix anything broken before showing them (cut text, unreadable contrast).
5. Send the three previews with SendUserFile (display render) with one Arabic line each: the idea and why it fits the audience.
6. Ask which one with AskUserQuestion (three options). He may combine ("a with the colours of c"); do that.
7. Copy the chosen `poster.json` and any assets it references to `posters/<slug>/`, then write `concept.md`: the chosen direction, the reason, what he changed. Run `poster_flow.py done`, then wait for his confirmation and run `approve`.

## Rules

- Three directions must be visibly different at thumbnail size. If two look alike, replace one.
- Previews use the real facts from the brief. A preview with placeholder text hides layout problems.
- Do not spend effort on images at this stage; use patterns and type. Images come in `poster-visual`.
