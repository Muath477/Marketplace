---
name: palette
description: "Builds a colorful but eye-comfortable palette in OKLCH for light and dark: five hues with one job each, soft neutrals, and measured contrast, glare and halation checks. Use for: الألوان, ألوان مريحة, باليت, ألوان متنوعة, color palette, comfortable colors."
---

# Palette

1. Read `${CLAUDE_PLUGIN_ROOT}/references/color-comfort.md`.
2. Take the base hue from the concept's world (a fabric, a material, a sky). Run `make_palette` (or `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/palette_check.py --hue <h> --harmony spread|analogous|split --mode light|dark`).
3. Give each hue one job; cut any hue without one.
4. Check his own colors with `check_palette`. `failing` must be empty and `comfort` must have no notes in both modes.
5. Show him a swatch strip with the jobs written under each color before building.
