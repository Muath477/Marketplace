---
name: pixel-portrait-create
description: "Full studio run for a pixel avatar: art director, three rendered variants, a blind critic, polish with animation and exports, then QA. Use for: سو لي صورة بكسل كاملة, أفضل نسخة بكسل, pixel avatar studio, create pixel portrait."
---

# Create a pixel portrait

1. Ask the questions in the `pixel-portrait` skill if they are not answered yet.
2. Pick the workflow:
   - one photo → `../../../plugins/design/pixel-portrait/workflows/photo-to-pixel.js` with `input_path`, `output_dir`, `mood`, `background`, `name`, `role`;
   - a description → `../../../plugins/design/pixel-portrait/workflows/prompt-to-pixel.js` with `description`, `output_dir`, `background`, `name`, `role`;
   - a folder → `../../../plugins/design/pixel-portrait/workflows/batch-team-pack.js` with `input_dir`, `output_dir`, `style`, `background`.
3. If workflows cannot run here, do the same steps by hand with the agents in order: `art-director` → `pixel-renderer` → `pixel-critic` → `sprite-polisher` → `qa-auditor`. The critic never sees the specs, only the contact sheet.
4. Show the winning preview image, the GIF, and the folder of exports. Then at most three numbered suggestions (another style, a team pack, putting it on the portfolio with `portfolio-studio`).

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
