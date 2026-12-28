# presentation

Make a presentation on any topic. Say what it is about; the plugin runs a workflow with gates and hands back a PDF, an optional PowerPoint file and the speaker notes.

## What's new in 1.7.0

- **Talk forge.** `presentation-talk-forge` drafts three storylines blind, lets three listeners attack them, and stops for his pick. On the second run it writes every slide with spoken notes, times them against the minutes, has three refuters confirm each problem, and fixes up to three rounds.
- **Timing tool.** `deck_timing` (script `deck_timing.py`) times the notes slide by slide against the minutes and names the slides that run long.
- **Speaker notes style.** The `speaker-notes` output style writes short spoken lines, picked in `/output-style`.
- **Settings.** `reply_language` (ar, en, both) and `talk_minutes` (the length when the brief names none), set in `/config`.
- **Evals.** Two test cases in `evals/`: a new deck request and a timed talk request.

## Use

Ask in plain words, for example "سو لي برزنتيشن عن مشروع التخرج" or `/presentation:presentation`. The entry skill opens a folder `decks/<slug>/` and runs the stages in order.

| Stage | Skill | Gate | Result |
|---|---|---|---|
| scan (his own project only) | `project-scan` | no | `project_profile.md` read from the site, repo and public accounts |
| brief | `presentation-brief` | yes | `brief.md` with the scope card |
| storyline | `presentation-storyline` | yes | `storyline.md`, one action title per slide |
| content | `presentation-content`, `presentation-research`, `presentation-notes`, `presentation-arabic` | no | `deck.json` and `sources.md` |
| design | `presentation-design`, `presentation-visuals` | no | `deck.html` |
| check | `presentation-check` | no | `check-report.json` with zero blockers |
| review | `presentation-review` | yes | `review.md` from a panel of three reviewers who discuss, then `export/contact-sheet.png` |
| export | `presentation-export` | no | `export/deck.pdf`, `speaker-notes.md`, optional `deck.pptx` |

`presentation-versions` makes shorter, longer, translated or re-themed copies of a finished deck. Every skill can also be called on its own.

## Team workflows

Rooms are teams of sub-agents with opposing stances. They propose blind, attack each other anonymously, and a judge outside the room decides. Each room feeds an existing skill and never replaces his gate. Read `references/team-protocol.md` before opening one.

| Skill | What it does |
|---|---|
| `storyline-room` 🎞️ | Which slide order and which action titles carry this talk to its goal inside the time? |
| `rehearsal-panel` 🎤 | Would this deck hold a real room, and which slides will lose it? |
| `opening-closing-room` 🚪 | Which opening and which closing make the room lean in and remember one thing? |

A room costs about nine agent runs for four members and one judge, so open one at a time and only for a decision that is worth it. State of a room is kept with `scripts/room.py` (`init`, `anonymize`, `check`, `status`, `letter`).

## Only what was asked

The brief holds a scope card (must include, must stay out, allowed sources). Every fact on a slide is in the brief or in `sources.md`. The review panel includes a reviewer who looks only for content nobody asked for. The scripts are short, have no comments and do only what the workflow needs.

## What the scripts do

| Script | Job |
|---|---|
| `deck_build.py` | `init` a spec, `validate` it, `build` the page from `deck.json` |
| `deck_check.py` | opens the page in Chromium and checks fit, type size, contrast, density, titles, images, QR decoding, Arabic rules, timing and structure |
| `deck_export.py` | `pdf`, `png`, `sheet`, `notes`, `verify`, `all` |
| `deck_pptx.py` | `build` and `verify` a PowerPoint file with right-to-left support |
| `deck_flow.py` | stage and gate tracking; refuses to skip a stage or close one without its files |
| `deck_timing.py` | times the speaker notes slide by slide against the minutes and names the slides that run long |

## Needs

Python 3 with `playwright` (and its Chromium), `Pillow`, `numpy`, `opencv-python`, `pypdf` and `python-pptx`. The QR generator (segno) and the fonts are bundled. LibreOffice is only needed to preview the PowerPoint file.

## Bundled

- Fonts under the SIL Open Font License: Noto Kufi Arabic, IBM Plex Sans Arabic, Amiri. Licences in `assets/fonts/LICENSES.txt`.
- segno in `scripts/segno`, BSD 3-Clause, licence beside it.

## Layout

```
.claude-plugin/plugin.json
skills/            one folder per skill
scripts/           builder, checker, exporters and flow tool
assets/            stylesheet, presenter script, fonts
references/        deck.json reference, themes, slide rules, storylines, Arabic slides, review rubric
```

## License

MIT

## التثبيت

```text
/plugin install presentation --marketplace Muath477/Marketplace
```
