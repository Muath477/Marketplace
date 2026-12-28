---
description: "Open a debate room for a poster decision."
argument-hint: "<idea-court|design|hook|launch> [poster-dir]"
---

# `/poster:debate` — Multi-Agent Poster Debate Room

You are executing `/poster:debate` for: `$ARGUMENTS`.

## Available Debate Rooms (`poster:team-room` + `poster_room_manage`)

- `idea-court` (`room_type: "poster-idea-court"`): Should this poster idea/angle be built, adjusted, or dropped? (`poster-idea-strategist` vs `poster-concept-judge`)
- `design` (`room_type: "poster-design-room"`): Which layout & visual direction wins before generating previews?
- `hook` (`room_type: "poster-hook-room"`): Which 3–7 word Arabic/bilingual headline stops passersby fastest?
- `launch` (`room_type: "poster-launch-panel"`): Final viewer panel before `Verdict: ship` and printing.

Pass Muath's preferences via `user_constraints` and show the 8-line Arabic gate summary + single taste question (`Needs Muath`).
