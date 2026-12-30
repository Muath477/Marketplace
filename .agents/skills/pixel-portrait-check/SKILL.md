---
name: pixel-portrait-check
description: "Checks any pixel-art PNG for blur, uneven scaling, half-transparent edges, too many colors and lonely pixels. Use for: افحص الصورة, الصورة مغبشة, check pixel art, QA pixel."
---

# Check a pixel image

1. Run `audit_pixel_image` with `image_path` (and `max_colors` if he set a palette limit).
2. Reply in Arabic: PASS or FAIL on line one, then the pixel block size, the color count, and each issue with its fix:
   - not pixel-perfect → scale by whole numbers with nearest neighbor;
   - half-transparent edges → make alpha only 0 or 255;
   - too many colors → lower the color count or pick a curated palette;
   - lonely pixels → use the `clean` style or re-render without dithering.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
