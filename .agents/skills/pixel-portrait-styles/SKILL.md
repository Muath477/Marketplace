---
name: pixel-portrait-styles
description: "Shows the style presets and palettes, or renders one photo in several looks side by side so he can pick. Use for: وش الستايلات, قارن الألوان, باليت, جرب أكثر من شكل, compare styles, palettes."
---

# Styles and palettes

1. Run `list_styles_and_palettes` and show each style in one line: name, what it feels like, grid size.
2. With a photo: run `make_variants` with three variants that differ in one thing each (style, palette or background), never three near-copies. Example:

```json
[
  {"grid_size": 64, "palette": "photo", "background": "dusk", "options": {"dither": "none", "colors": 24}},
  {"grid_size": 48, "palette": "sweetie16", "background": "stars", "options": {"dither": "bayer"}},
  {"grid_size": 40, "palette": "desert-coffee", "background": "solid", "options": {"dither": "none", "colors": 16}}
]
```

3. Show `variants_sheet.png` and ask which letter he wants.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
