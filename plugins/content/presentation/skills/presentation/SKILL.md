---
name: presentation
description: "Start here for any presentation: talk, pitch, course or project. Use for: برزنتيشن, عرض تقديمي, سو لي برزنتيشن, make a deck."
---

# Presentation

Single entry point. The topic can be anything. Take one line from Muath ("برزنتيشن عن ...") and carry it through the workflow until he holds a finished deck, stopping only at the gates.

## Settings

- Reply language setting: ${user_config.reply_language}. `ar` means reply in Arabic, `en` in English, `both` in Arabic first and then one short English line. The deck language still comes from the brief.
- Talk length setting: ${user_config.talk_minutes} minutes. When the brief names no length, use this for `--minutes`, the slide count and the notes length.

## Set up

1. Pick a short ASCII kebab-case slug from the topic and use the folder `decks/<slug>/` in the working directory.
2. Run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_flow.py init decks/<slug>`.
3. Say in one sentence, in the reply language, what you are about to do.

## Start from his project

When the deck is about his own project or platform and `decks/<slug>/project_profile.md` does not exist, load `presentation:project-scan` before the brief. It reads the project, looks across the web and social platforms, and writes the profile that the brief, storyline and sources start from. Skip it for any other topic.

## The workflow

Run the stages in order. For each stage: `deck_flow.py start decks/<slug> <stage>`, load the skill with the Skill tool and follow it, then `deck_flow.py done decks/<slug> <stage>`. The script refuses to close a stage whose files are missing and refuses to start a stage before the previous one is closed. At a gate, show the result to Muath, wait for his yes, then run `deck_flow.py approve decks/<slug> <stage>`.

| Stage | Skill | Gate | Closes when |
|---|---|---|---|
| brief | `presentation:presentation-brief` | yes | `brief.md` exists |
| storyline | `presentation:presentation-storyline` | yes | `storyline.md` exists |
| content | `presentation:presentation-content` (with `presentation-research` for facts, `presentation-notes` for speaker notes, `presentation-arabic` for Arabic) | no | `deck.json` and `sources.md` exist |
| design | `presentation:presentation-design`, `presentation:presentation-visuals` when there are images | no | `deck.html` exists and is newer than `deck.json` |
| check | `presentation:presentation-check` | no | `check-report.json` has zero blockers and is newer than the deck |
| review | `presentation:presentation-review` | yes | `review.md` says `Verdict: ship` and `export/contact-sheet.png` exists |
| export | `presentation:presentation-export` | no | `export/deck.pdf` and `export/speaker-notes.md` exist |

`deck_flow.py status decks/<slug>` shows where things stand. Use it after any interruption.

## Other requests

| He wants | Load |
|---|---|
| A deck about his own project or platform, read from the project itself | `presentation:project-scan`, then the workflow |
| A PowerPoint file, or the PDF again | `presentation:presentation-export` |
| A shorter or longer version, another language, another theme, a handout | `presentation:presentation-versions` |
| An existing deck checked | `presentation:presentation-check` |
| A second opinion on a deck | `presentation:presentation-review` |
| Only the speaker notes | `presentation:presentation-notes` (the `speaker-notes` output style keeps them spoken and short) |
| The whole talk built by a team and fitted to the minutes: storyline options, slides, notes, timing, fixes | `presentation:presentation-talk-forge` |
| Only Arabic wording or typography | `presentation:presentation-arabic` |
| A change after the deck is finished | `deck_flow.py reopen decks/<slug> <stage> "<reason>"` from the earliest stage the change touches: facts go to brief, order goes to storyline, words go to content, look goes to design |

## Team workflows

Rooms are teams of sub-agents with opposing stances. They propose blind, attack each other anonymously, and a judge outside the room decides. Each room feeds an existing skill and never replaces his gate. Read `references/team-protocol.md` before opening one.

| Room | Open it when |
|---|---|
| `presentation:storyline-room` | Which slide order and which action titles carry this talk to its goal inside the time? |
| `presentation:rehearsal-panel` | Would this deck hold a real room, and which slides will lose it? |
| `presentation:opening-closing-room` | Which opening and which closing make the room lean in and remember one thing? |

A room costs about nine agent runs for four members and one judge, so open one at a time and only for a decision that is worth it. State of a room is kept with `scripts/room.py` (`init`, `anonymize`, `check`, `status`, `letter`).

## Only what was asked, and reviewed

People will review this deck, so nothing may appear that he did not ask for or that cannot be traced.

- `brief.md` carries a scope card: what must be in, what must stay out, and where facts may come from. Every later stage works inside it.
- Every number, name, date and claim on a slide is in `brief.md` or in `sources.md` with a source. If it is in neither, it does not go on a slide.
- No extra slides, images, logos, quotes, statistics or "bonus" sections. A suggestion goes to Muath as a question, not onto the deck.
- The review stage is a panel of separate reviewers that discuss before the verdict; see `presentation-review`.
- The scripts in this plugin are held to the same bar: short functions, short files, no comments, nothing unrequested.

## Rules

- Ask as little as possible. A one-line request is enough to start; the brief stage asks one round of questions and states its defaults.
- When he is not present, take the most reasonable reading, write it at the top of `brief.md` under "Assumptions", and carry on. Stop only for facts you cannot invent: a date, a figure, a name, a claim.
- Never invent facts, statistics, logos, quotes or photos of real people. Sample numbers are marked as sample numbers on the slide.
- The deck carries no mention of AI, the tool or the session anywhere, including the notes and file names.
- Show previews with SendUserFile (display render). Deliver the final PDF and PPTX the same way.
- Reply to him in the reply language setting: short, what is ready, what you need from him. Do not describe the machinery unless he asks.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool, three or four agents at a time. When a result has a `files` list, write each entry to its path. Inputs are in `${CLAUDE_PLUGIN_ROOT}/workflows/README.md`.

- `presentation:storyline-options`: three storylines written blind, ranked by three listeners. Needs `brief_path`.
- `presentation:deck-polish-loop`: review, fix, review again with a fresh reviewer. Needs `deck_dir`.
- `presentation:presentation-talk-forge` (skill `presentation:presentation-talk-forge`): three storylines drafted blind, attacked by three listeners, then it stops for his pick; the second run writes each slide with spoken notes in a pipeline, times them with `deck_timing`, keeps only problems two of three refuters confirm, and fixes up to three rounds. Needs `deck_dir`.
- `presentation:team-room`: Run one debate room: blind positions, anonymous attacks, then a judge from outside the room.

## Agents and tools

`presentation:deck-writer` writes and repairs slides, `presentation:deck-reviewer` judges a deck it did not make. Tools (`mcp__plugin_presentation_deck-tools__<tool>`): `deck_status`, `deck_build`, `deck_check`, `deck_export`, `deck_powerpoint`, `deck_timing` (notes timed slide by slide against the minutes, with the slides that run long). Output style: `speaker-notes`.

**When the tools are not in the chat** (the phone app and the web do not load them), run any of them from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.
