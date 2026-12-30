---
name: pixel-portrait-export
description: "Exports a pixel avatar to every platform size without blur, plus a showcase card and a 1200x630 social card. Use for: صدر المقاسات, صورة لينكدان وقيت هب, فافيكون, export avatar pack, social card."
---

# Export pack

1. Run `export_avatar_pack` on `grid.png` (with its background) with `name` and `role` in Latin letters.
2. Files: `avatar_1024`, `avatar_512`, `github_500`, `linkedin_400`, `x_400`, `whatsapp_640`, `discord_256`, `apple_touch_180`, `favicon_32`, `favicon.ico`, `showcase_card`, `og_image_1200x630`.
3. Sizes that are not a whole multiple of the grid are centered on the background color instead of being stretched, so every pixel stays square.
4. Arabic names are left off the cards (the image font has no Arabic shaping); the portfolio shows them as real text.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
