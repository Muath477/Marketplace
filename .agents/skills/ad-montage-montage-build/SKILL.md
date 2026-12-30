---
name: ad-montage-montage-build
description: "Builds the video from timeline.json with the built-in studio engine. Use for: ابني المقطع, سو التايم لاين, رندر الفيديو, build the video, render the timeline."
---

# Build

Read `../../../plugins/content/ad-montage/references/timeline-spec.md` and `motion-rules.md`. Set `STUDIO=../../../plugins/content/ad-montage/studio`.

## Steps

1. Write the scene list first, one line per scene: the sentence it serves, its type, its one moment of delight. Read it as a story. If two scenes do the same job, cut one.
2. Write `timeline.json` in the project root. Time everything with `s` and `b` references. Take positions from the capture's `.json`.
3. Alternate density: a busy scene, then a calm one. Use `look: inverse` two or three times at turning points.
4. `python $STUDIO/lint_timeline.py timeline.json` and fix every `block`. Keep a `warn` only with a reason written in `notes.md`.
5. Check stills at the start, middle and end of each scene:
   `python $STUDIO/render_video.py timeline.json --still 6.4 --out check/6.4.png`
   Look at each one: clipped or crowded words, empty half frame, blur, wrong Arabic order, the pointer off its button.
6. Check the other shapes the same way with `--shape 4x5`, `9x16-ad` or `16x9`. Positions come from the shape's own layout, so fix content, not coordinates.
7. Render one full pass: `python $STUDIO/render_video.py timeline.json --out check/draft.mp4`, then look at the contact sheet from `check_video.py`.

Rendering takes roughly the length of the film on a two-core machine. Run it in the foreground with enough time.

## Beyond the engine

The engine covers most films. For one scene it cannot express, render that scene with another tool as a video without sound and place it as a `clip`. 3D only when he asks.

## Rules

- Change the timeline, never a rendered file.
- One idea per scene. A scene that needs two headlines is two scenes.
- Do not fill silence with movement. A held frame before the key moment is a decision.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
