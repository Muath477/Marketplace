---
name: pixel-portrait-animate
description: "Makes a pixel avatar move: a one-pixel idle bob, twinkling stars and a blink, as a GIF and a sprite sheet ready for a web page. Use for: حرك الصورة, أفاتار متحرك, خله يرمش, animate pixel avatar, idle animation, sprite sheet."
---

# Animate

1. Use `subject_grid.png` from a render folder (the subject with an empty background).
2. Blink: for a drawn avatar, take the eye cells from the renderer's notes; for a photo, find the eyes by reading `grid.png` and list their `[row, column]` cells, with the skin color as `blink_color`.
3. Run `animate_avatar` with `subject_png`, `output_dir`, `background`, and the blink cells if any.
4. Show `idle.gif`. For a web page, `idle_sprite.png` plus `idle_sprite.json` give frames, frame size and timing: animate it with CSS `steps(frames)` and `image-rendering: pixelated`, and stop it under `prefers-reduced-motion`.
5. On a web page, follow `../../../plugins/design/pixel-portrait/references/motion-2026.md`: the sprite plays with `steps()` only while the avatar is on screen (`animation-timeline: view()` or a class from IntersectionObserver), stops under reduced motion and shows the still `avatar_512.png` there, and never moves the layout. Check the page with `python3 ../../../plugins/design/pixel-portrait/scripts/motion_lint.py <site folder>`.
6. When the result says the subject fills the frame, the bob is off: say so and offer a plain-background photo or prompt mode.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
