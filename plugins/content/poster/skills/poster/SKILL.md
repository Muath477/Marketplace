---
name: poster
description: "Start here for any poster: event, course, product, campaign or notice. Use for: بوستر, بوسترات, سو لي بوستر, make a poster."
---

# Poster

Single entry point. The topic can be anything. Your job is to take one line from Muath ("بوستر عن ...") and talk the mood through with him, then carry it through the workflow until he holds a print-ready file, stopping only at the gates.

**Talk before tokens.** Every new poster starts with `poster:poster-mood`. No research, agent, workflow or preview runs before his yes on the feeling and the scene. Checking, resizing or exporting an existing poster skips it.

## Settings

- Reply language setting: ${user_config.reply_language}. `ar` means reply in Arabic, `en` in English, `both` in Arabic first and then one short English line. The language on the poster itself still comes from the brief.
- Default size setting: ${user_config.default_size}. When he names no size, the brief and the master poster use this size. Other sizes come later from `poster:poster-variants` or `poster:poster-campaign-pack`.

## Set up

1. Pick a short ASCII kebab-case slug from the topic and use the folder `posters/<slug>/` in the working directory.
2. Run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_flow.py init posters/<slug>`.
3. Say in one sentence, in the reply language, what you are about to do.

## Start from an idea or his project

- When the poster starts from a rough or untested idea ("فكرة بوستر", "اختبر فكرة البوستر", `/poster:idea`), run `poster:poster-deep-think` -> `poster:poster-idea-lab` -> `poster:poster-market-intel` (`google-search` MCP) -> `poster:poster-stress-test` (`/50` scorecard + pre-mortem) -> `poster:poster-theme-studio` before locking `brief.md`.
- When designing around an existing brand or synthesizing an idea-born theme ("تصميم على الثيم", "على ثيم المنصة", `/poster:theme`), run `poster:poster-theme-studio` (`poster_theme_extract` + `poster_theme_lock`, verified by `poster_theme_audit`).
- When the poster is about his own project or platform and `posters/{slug}/project_profile.md` does not exist, load `poster:poster-project-scan` before the brief. It reads the project, searches Google across comparable campaigns and galleries, and writes `project_profile.md`. Skip it for any other topic.

## The workflow

Run the stages in order. For each stage: `poster_flow.py start posters/<slug> <stage>`, load the skill with the Skill tool and follow it, then `poster_flow.py done posters/<slug> <stage>`. The script refuses to close a stage whose files are missing and refuses to start a stage before the previous one is closed. At a gate, show the result to Muath, wait for his yes, then run `poster_flow.py approve posters/<slug> <stage>`.

| Stage | Skill | Gate | Closes when |
|---|---|---|---|
| mood | `poster:poster-mood` | yes | `mood.md` exists |
| idea (optional) | `poster:poster-idea-lab` -> `poster-market-intel` -> `poster-stress-test` | yes | `idea-card.md` and `stress-test-report.md` exist |
| brief | `poster:poster-brief` | yes | `brief.md` exists |
| look | `poster:poster-market-intel`, or the `poster:poster-trend-scan` workflow | no | `market-intel.md` exists and was read in the last 30 days |
| concept | `poster:poster-concept` | yes | `concept.md` and `poster.json` exist |
| copy | `poster:poster-copy` (with `poster:poster-arabic` for Arabic) | no | `copy.md` exists |
| build | `poster:poster-layout`, `poster:poster-visual` when there is an image or logo | no | `poster.html` exists |
| check | `poster:poster-check` | no | `check-report.json` has zero blockers and is newer than `poster.html` |
| review | `poster:poster-review` | yes | `review.md` says `Verdict: ship` and `export/preview.png` exists |
| export | `poster:poster-export` | no | the print PDF exists |

`poster_flow.py status posters/<slug>` shows where things stand. Use it after any interruption.

## Other requests

| He wants | Load |
|---|---|
| Think together on a poster angle & stress-test it out of 50 | `poster:poster-idea-lab`, `poster:poster-market-intel`, `poster:poster-stress-test` |
| A poster about his own project or platform, read from the project itself | `poster:poster-project-scan`, then the workflow |
| The same poster in other sizes, social crops, a second language, a dark version, headline tests | `poster:poster-variants` |
| A whole campaign from one approved poster: story, feed and print, copy options judged by viewers, every size checked and fixed | `poster:poster-campaign-pack` |
| An existing poster checked | `poster:poster-check` |
| A second opinion on a poster | `poster:poster-review` |
| Help only with Arabic wording or typography | `poster:poster-arabic` |
| A team to debate the direction before the three previews | `poster:poster-design-room` |
| A team to debate and rank headlines | `poster:poster-hook-room` |
| A moving version for stories, feeds and screens ("بوستر متحرك") | `poster:poster-motion` |
| A reaction to a poster ("قديم", "مو ملفت", "أحسن وأكثر إبداع") | `poster:poster-feedback` |
| A poster that belongs to a video campaign | `theme_bridge.py` in `poster:poster-theme-studio`, then the workflow |
| A whole series of different posters (20, 30, more) | `poster:poster-series-studio` |
| A panel of viewers to decide ship or fix | `poster:poster-launch-panel` |
| A change after the poster is finished | `poster_flow.py reopen posters/<slug> <stage> "<reason>"` from the earliest stage the change touches: facts go to brief, look goes to build, words go to copy |

## Team workflows

Rooms are optional. They cost about three to five times one agent and are worth it when the choice is a matter of taste: run `poster-idea-court` before the brief, `poster-design-room` between the brief and `poster-concept`, `poster-hook-room` before `poster-copy`, and `poster-launch-panel` in place of the single reviewer in `poster-review`. All rooms follow `references/team-protocol.md` and keep the same gates, so no stage is skipped.

## Rules

- A one-line request is enough to start. The mood talk asks one question at a time, four at most; the brief stage asks only for missing facts.
- When he is not present, take the most reasonable reading, write it at the top of `brief.md` under "Assumptions", and carry on. Stop only for facts you cannot invent: a date, price, place, phone number, URL or claim.
- The topic can be anything: a shop, a clinic, an event, a cause, an app. Never carry one project's name, colours or facts into another.
- Offer the moving version in one line when the poster will be shared online.
- Never invent facts, logos, photos of real people or quotes.
- The poster carries no mention of AI, the tool or the session anywhere, including the footer and file names.
- Show previews with SendUserFile (display render). Deliver the final PDF and PNG the same way.
- Reply to him in the reply language setting: short, what is ready, what you need from him. Do not describe the machinery unless he asks.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool and the agents in this plugin, three or four at a time. When a result has a `files` list, write each entry to its path. Inputs for each one are in `${CLAUDE_PLUGIN_ROOT}/workflows/README.md`.

- **Trend Scan** (`poster:poster-trend-scan`): three scouts look at real posters, checkers reopen every link, one writer counts.
- **Polish Loop** (`poster:poster-polish-loop`): review, fix, review again with a fresh reviewer, up to three rounds.
- **Deep Think & Theme Design** (`poster:poster-theme-design`): Deep Thinking (`thinking-dossier.md`) -> Brand/Idea Theme Lock (`theme-lock.json`) -> 3 Theme-Locked Concepts -> Build (`bold`/`editorial`/`event`/`split`/`spotlight`/`type`/`index`/`micro`) & Theme Audit.
- **Idea Validation Pipeline** (`poster:poster-idea-validation`): Deep Think + 4-angle Google Search intel -> source verify -> 2 Pre-Mortems + 3 Blind Judges (`/50`).
- **Team Room** (`poster:team-room`): automated blind Round 1, anti-sycophancy Round 2, adaptive Devil's Advocate Round 3, and neutral Judge verdict (`poster-idea-court`, `poster-design-room`, `poster-hook-room`, `poster-launch-panel`).
- **Domain Pipeline** (`poster:poster-flow`): Deep Think & Theme Lock -> 3 visual directions -> `poster-copywriter` word budget -> `poster-builder` HTML/checks/theme audit -> independent `poster-reviewer` gate.
- **Series Pipeline** (`poster:poster-series`): batch campaign posters.
- **Campaign Pack** (`poster:poster-campaign-pack`, skill `poster:poster-campaign-pack`): from one approved poster, blind copy options ranked by three viewers, then it stops for his pick; on the second run it builds every size, three checkers try to break each one with `poster_contrast_check`, `poster_word_budget_check`, `poster_size_spec` and `poster_check`, a problem stays only when two of three refuters confirm it, and a fix loop runs at most three rounds.

## Bundled Agents, MCP Tools & Workflows

- **Agents (`agents/`, 7):** `poster-trend-scout`, `poster-art-director`, `poster-idea-strategist`, `poster-concept-judge`, `poster-builder`, `poster-reviewer`, `poster-copywriter`.
- **MCP Servers (`.mcp.json`):**
  - `poster-tools` (8 tools): `poster_room_manage`, `poster_contrast_check`, `poster_size_spec`, `poster_concept_scorecard`, `poster_word_budget_check`, `poster_theme_extract`, `poster_theme_lock`, `poster_theme_audit`.
  - `poster-studio` (9 tools): `poster_flow_status`, `poster_build`, `poster_check`, `poster_preview`, `poster_print_pdf`, `poster_png`, `poster_motion`, `poster_picture_info`, `poster_evidence_age`.
  - `google-search`: `google_search`, `google_poster_inspiration`, `google_competitor_campaigns` (with `WebSearch` fallback).
- **Workflows (`workflows/`, 8):** `poster:poster-trend-scan`, `poster:poster-polish-loop`, `poster:poster-theme-design`, `poster:poster-idea-validation`, `poster:team-room`, `poster:poster-flow`, `poster:poster-series`, `poster:poster-campaign-pack`.

**When the tools are not in the chat** (the phone app and the web do not load them), any tool above runs from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.
