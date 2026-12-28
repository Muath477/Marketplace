---
name: presentation-talk-forge
description: "Forges a whole talk with a team: three storylines drafted blind and attacked by an audience panel, then every slide written with spoken speaker notes, timed against the minutes, refuted and fixed. Use for: جهز لي العرض كامل بفريق, اكتب الشرائح والملاحظات وتوقيتها, عرض مضبوط على الوقت, talk forge, build my talk with timing."
---

# Presentation talk forge

From an approved brief to a deck with speaker notes that fits the minutes. The storyline is his choice, so the forge runs twice and stops between the two runs.

## Before it runs

- `decks/<slug>/brief.md` exists and the brief stage is approved (`deck_flow.py status decks/<slug>`). If not, start with `presentation:presentation`.
- Minutes: the minutes in the brief, or the talk length setting when the brief names none.

## Two runs, one gate

1. **Storyline run.** Run the workflow `presentation:presentation-talk-forge` with `{ "deck_dir": "decks/<slug>", "minutes": <M> }`. Three writers draft storylines blind from three openings (a question, the result first, one real story). Three listeners (a first-timer, an expert heckler, a decider with five minutes) try to break each one and rank them; a weak point is kept only when two listeners hit the same slide. It returns `verdict: "needs_choice"`. Show the options in his reply language, one line each with points and weak points, and wait for his pick. Save the chosen titles to `storyline.md` and approve the storyline stage.
2. **Slides run.** Run it again with `{ "deck_dir": "decks/<slug>", "minutes": <M>, "chosen_storyline": { "titles": [...] } }`. One `deck-writer` per slide writes the slide and its spoken notes inside its time share. The deck is assembled, built, checked with `deck_check`, and timed with `deck_timing`. Three seats from the room look for problems, three `deck-reviewer` refuters keep only what at least two of them can see, and a fix loop repairs, rebuilds and re-times up to three rounds, stopping early on a pass or when a round fixes nothing.

A result of `ready_for_review` goes to `presentation:presentation-review` and his gate. A result of `fix` lists the open problems; show them and ask.

## Without the Workflow tool

On claude.ai or the phone, follow the same phases with the Agent tool, three or four agents at a time, and run the tools from the shell with `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs deck_timing '{"spec":"decks/<slug>/deck.json"}'`. Keep the stop for his storyline pick, the two-of-three rule and the three-round limit.

## Rules

- Every number, name and date on a slide or in the notes is in `brief.md` or `sources.md`.
- No extra slides or bonus sections beyond the chosen storyline.
- The notes follow the `speaker-notes` output style: spoken lines, short, one idea each.
