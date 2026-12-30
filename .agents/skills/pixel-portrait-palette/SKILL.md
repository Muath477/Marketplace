---
name: pixel-portrait-palette
description: "Builds a comfortable color set for the avatar backdrop in OKLCH, light and dark, with measured contrast and no glare, or checks his site's colors. Use for: ألوان الخلفية, ألوان مريحة, palette, avatar colors."
---

# Palette

1. Read `../../../plugins/design/pixel-portrait/references/color-comfort.md`.
2. Take the base hue from his world (his shemagh red, a sky, a stone) and run `make_palette` for light and dark.
3. Give each color a job: background, accent, detail. Check his own colors with `check_palette`.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
