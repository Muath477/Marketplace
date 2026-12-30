---
name: pixel-portrait-backdrop
description: "Changes the background of an existing avatar, pixel or illustrated: cuts the subject out of a plain background, builds a comfortable palette, renders wash, pattern, blueprint or sky backdrops in light and dark, and exports a 500 px GitHub copy and a circle preview. Use for: غير خلفية الصورة, خلفية الأفاتار, خلفية جيت هاب, change avatar background, GitHub avatar."
---

# Backdrop

1. Cut out the subject: `cut_plain_background` (or `python3 ../../../plugins/design/pixel-portrait/scripts/cutout.py <image> <out.png>`). Look at the edges around dark details before going on.
2. Colors: `make_palette` in light and dark, or his site's colors when he has a site. Read `../../../plugins/design/pixel-portrait/references/color-comfort.md`.
3. Render: `make_backdrops` with the colors (background first) and the styles to try.
4. Test every result with `thumb_check`; drop any that fails at 20 px.
5. Show him the circle previews side by side with the question tool and recommend one. For new ideas beyond the four styles, run `backdrop-lab`.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
