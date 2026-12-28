---
name: presentation-notes
description: "Writes what to say on each slide. Use for: ملاحظات المتحدث, وش أقول في كل شريحة, نص الكلام, speaker notes, what do I say."
---

# Speaker notes

Used by the content stage, or on its own for an existing deck. The notes live in `deck.json` under each slide's `notes`, and `deck_export.py notes` exports them.

## Steps

1. Read `minutes` in `deck.json`. Spoken speed is about 120 words a minute, so the total of all notes should be close to `minutes x 120` words.
2. For each slide write the notes in the register of the talk, in the first person, as he would say them aloud: the point in one sentence, one example or number, then the bridge to the next slide.
3. Skip notes on `title`, `section` and `agenda` slides unless he wants an opening line.
4. Put time marks only when he asks for them.
5. Run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_check.py decks/<slug>/deck.html` after a build; the timing rule warns when the notes are far too long or too short for the minutes. For a slide-by-slide table, run `deck_timing` (or `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_timing.py decks/<slug>/deck.json`); it names the slides whose notes run over twice their fair share.

## Rules

- Notes add what the slide does not show. Never repeat the slide word for word.
- Facts in the notes follow the same rule as the slides: they are in the brief, his material or `sources.md`.
- No stage directions like "smile" and no jokes he did not ask for.
- Short sentences that are easy to say; avoid long chains of clauses.
