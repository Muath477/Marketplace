---
description: "Open a debate room for an ad decision."
argument-hint: "<idea-court|writers-room|hook-lab|cut-review|premiere> [project-dir]"
---

# `/ad-montage:debate` — Multi-Agent Ad Debate Room

You are executing `/ad-montage:debate` for: `$ARGUMENTS`.

## Available Debate Rooms (`ad-montage:team-room` + `montage_room_manage`)

- `idea-court` (`room_type: "ad-idea-court"`): Should this ad angle be produced, adjusted, or dropped? (`ad-idea-strategist` vs `ad-concept-judge`)
- `writers-room` (`room_type: "montage-writers-room"`): Debate core angle, buyer complaint hook, and narrative arc before scripting.
- `hook-lab` (`room_type: "montage-hook-lab"`): Rank competing 0–3s Saudi TikTok/Reels/Snapchat openings.
- `cut-review` (`room_type: "montage-cut-review-room"`): Stress-test rough cut pacing before captions and final mix.
- `premiere` (`room_type: "montage-premiere-panel"`): Final Saudi viewer panel before publishing.

Pass Muath's direction via `user_constraints` and show the 8-line Arabic gate summary + `Needs Muath`.
