---
name: pixel-portrait-small-size
description: "Tests an avatar where it really lives: as a circle at 16, 20, 32, 48 and 96 px on GitHub light and dark and LinkedIn, with the face-to-background gap and busy corners measured. Use for: هل تنقرا صغيرة, اختبار الحجم الصغير, شكلها في جيت هاب, thumbnail test, small size test."
---

# Small size

1. Read `../../../plugins/design/pixel-portrait/references/small-size.md`.
2. Run `thumb_check` on each candidate (`pixel_art: true` for pixel art, so it scales with nearest neighbour).
3. Show him the sheet. Pass means the face reads at 20 px, the face-to-background gap is at least 0.08 and the top corners are calm.
4. When it fails: raise the contrast between the face and the backdrop, quiet the corners, or crop tighter so the head fills about two thirds of the frame.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
