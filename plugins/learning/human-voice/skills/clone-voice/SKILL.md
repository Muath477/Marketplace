---
name: clone-voice
description: "Learns your writing style from three or more of your own texts. Use for: قلد أسلوبي, استنسخ صوتي, هذا أسلوبي, clone voice."
---

# Clone Voice

Extracts the user's personal voice print (few-shot stylometry) and sets the four tone dials in `voice-dna.json`.

## Steps

1. Collect 3 to 10 real samples of the user's own writing, and ask about their preference on the four `style_dials` (`warm`, `enthusiastic`, `headers_and_lists`, `emojis`) when needed.
2. Call **`voice_extract_dna`** with `{ samples, folder, author_name, dialect, style_dials }` to save `voice-dna.json`.
3. The session-start hook then gives this voice print to Claude once per session, as quiet preference facts.
