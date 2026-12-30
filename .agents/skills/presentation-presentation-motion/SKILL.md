---
name: presentation-presentation-motion
description: "Adds motion to a deck that helps the room follow: builds that reveal one point at a time, a slide-to-slide move that shows what changed, and kinetic Arabic headlines by word. Use for: حركة الشرائح, انتقالات, أنيميشن للعرض, تحريك البرزنتيشن, slide transitions, animate the deck."
---

# Motion in a deck

Read `../../../plugins/content/presentation/references/motion-2026.md` first. In a talk, motion paces attention: the room looks where something moved.

## When a slide moves

| Slide | Motion |
|---|---|
| A list of points | build one point per click, nothing else moves |
| Before and after, or a number that changed | the shared element moves to its new place (View Transition, `view-transition-name` on both slides) |
| A diagram | draw the flow in the order you explain it |
| A big claim or the title | the headline arrives word by word, the first word read first |
| Everything else | no motion |

## Steps

1. Mark the motion in the storyline: one column "moves" per slide with one of the rows above, or "none". Most slides say none.
2. Build it in the deck page with CSS and the View Transitions API. Builds are a class added per click; diagrams draw with `stroke-dashoffset` and `pathLength="100"`.
3. Arabic headlines split by word, never by letter. Horizontal moves mirror under `dir="rtl"`.
4. Check:
   - `python3 ../../../plugins/content/presentation/scripts/motion_lint.py <deck folder>` says `pass`.
   - Every slide still reads complete with motion off (export, PDF and reduced motion).
   - Each move lasts 300 to 500 ms; the speaker never waits for it.

## Rules

- One kind of slide transition for the whole deck.
- No spinning, bouncing or flying text.
- The PDF and PowerPoint exports show the final state of every slide.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
