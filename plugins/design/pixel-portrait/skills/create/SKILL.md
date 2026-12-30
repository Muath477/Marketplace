---
name: create
description: "Full studio run for a pixel avatar: art director, three rendered variants, a blind critic, polish with animation and exports, then QA. Use for: سو لي صورة بكسل كاملة, أفضل نسخة بكسل, pixel avatar studio, create pixel portrait."
---

# Create a pixel portrait

1. Ask the questions in the `pixel-portrait` skill if they are not answered yet.
2. Pick the workflow:
   - one photo → `pixel-portrait:photo-to-pixel` with `input_path`, `output_dir`, `mood`, `background`, `name`, `role`;
   - a description → `pixel-portrait:prompt-to-pixel` with `description`, `output_dir`, `background`, `name`, `role`;
   - a folder → `pixel-portrait:batch-team-pack` with `input_dir`, `output_dir`, `style`, `background`.
3. If workflows cannot run here, do the same steps by hand with the agents in order: `art-director` → `pixel-renderer` → `pixel-critic` → `sprite-polisher` → `qa-auditor`. The critic never sees the specs, only the contact sheet.
4. Show the winning preview image, the GIF, and the folder of exports. Then at most three numbered suggestions (another style, a team pack, putting it on the portfolio with `portfolio-studio`).
