---
name: channel-write
description: "Writes or adapts text for WhatsApp, email, a post, a code review or chat. Use for: اكتب واتساب, اكتب إيميل, اكتب بوست, channel write."
---

# Channel Write

Writes or adapts text to fit the chosen channel (`whatsapp`, `email`, `post`, `code-review`, `chat`), using the three before/after examples per channel in `../../references/channel-presets.md`.

## Steps

1. Open the channel's examples and limits in `../../references/channel-presets.md`.
2. Follow `voice-dna.json` and the four `style_dials` (`warm`, `enthusiastic`, `headers_and_lists`, `emojis`).
3. Write in clear active language that opens with the point.
4. Check with **`voice_ai_tell_lint`**, **`voice_readability_check`** (`mode` = the channel) and **`voice_scorecard`** (rewrite when the score is under 35/50). When adapting an existing text, run **`voice_fact_diff`** so no fact is lost.
5. Show the message ready to copy. Never send it on the user's behalf.
