---
name: portfolio-studio-palette
description: "Builds a colorful but eye-comfortable palette in OKLCH for light and dark: five hues with one job each, soft neutrals, and measured contrast, glare and halation checks. Use for: الألوان, ألوان مريحة, باليت, ألوان متنوعة, color palette, comfortable colors."
---

# Palette

1. Read `../../../plugins/design/portfolio-studio/references/color-comfort.md`.
2. Take the base hue from the concept's world (a fabric, a material, a sky). Run `make_palette` (or `python3 ../../../plugins/design/portfolio-studio/scripts/palette_check.py --hue <h> --harmony spread|analogous|split --mode light|dark`).
3. Give each hue one job; cut any hue without one.
4. Check his own colors with `check_palette`. `failing` must be empty and `comfort` must have no notes in both modes.
5. Show him a swatch strip with the jobs written under each color before building.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
