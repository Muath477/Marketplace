---
name: poster
description: "Start here for any poster: event, course, product, campaign or notice. Use for: بوستر, بوسترات, سو لي بوستر, make a poster."
---

> Paths that start with `../../../plugins/content/poster` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Poster

Single entry point. The topic can be anything. Your job is to take one line from Muath ("بوستر عن ...") and talk the mood through with him, then carry it through the workflow until he holds a print-ready file, stopping only at the gates.

**Talk before tokens.** Every new poster starts with `../../../plugins/content/poster/skills/poster-mood/SKILL.md`. No research, agent, workflow or preview runs before his yes on the feeling and the scene. Checking, resizing or exporting an existing poster skips it.

## Set up

1. Pick a short ASCII kebab-case slug from the topic and use the folder `posters/<slug>/` in the working directory.
2. Run `python3 ../../../plugins/content/poster/scripts/poster_flow.py init posters/<slug>`.
3. Say in Arabic, in one sentence, what you are about to do.

## Start from an idea or his project

- When the poster starts from a rough or untested idea ("فكرة بوستر", "اختبر فكرة البوستر", `/poster:idea`), run `../../../plugins/content/poster/skills/poster-deep-think/SKILL.md` -> `../../../plugins/content/poster/skills/poster-idea-lab/SKILL.md` -> `../../../plugins/content/poster/skills/poster-market-intel/SKILL.md` (`google-search` MCP) -> `../../../plugins/content/poster/skills/poster-stress-test/SKILL.md` (`/50` scorecard + pre-mortem) -> `../../../plugins/content/poster/skills/poster-theme-studio/SKILL.md` before locking `brief.md`.
- When designing around an existing brand or synthesizing an idea-born theme ("تصميم على الثيم", "على ثيم المنصة", `/poster:theme`), run `../../../plugins/content/poster/skills/poster-theme-studio/SKILL.md` (`poster_theme_extract` + `poster_theme_lock`, verified by `poster_theme_audit`).
- When the poster is about his own project or platform and `posters/{slug}/project_profile.md` does not exist, load `../../../plugins/content/poster/skills/poster-project-scan/SKILL.md` before the brief. It reads the project, searches Google across comparable campaigns and galleries, and writes `project_profile.md`. Skip it for any other topic.

## The workflow

Run the stages in order. For each stage: `poster_flow.py start posters/<slug> <stage>`, load the skill with the Skill tool and follow it, then `poster_flow.py done posters/<slug> <stage>`. The script refuses to close a stage whose files are missing and refuses to start a stage before the previous one is closed. At a gate, show the result to Muath, wait for his yes, then run `poster_flow.py approve posters/<slug> <stage>`.

| Stage | Skill | Gate | Closes when |
|---|---|---|---|
| mood | `../../../plugins/content/poster/skills/poster-mood/SKILL.md` | yes | `mood.md` exists |
| idea (optional) | `../../../plugins/content/poster/skills/poster-idea-lab/SKILL.md` -> `poster-market-intel` -> `poster-stress-test` | yes | `idea-card.md` and `stress-test-report.md` exist |
| brief | `../../../plugins/content/poster/skills/poster-brief/SKILL.md` | yes | `brief.md` exists |
| look | `../../../plugins/content/poster/skills/poster-market-intel/SKILL.md`, or the `../../../plugins/content/poster/workflows/poster-trend-scan.js` workflow | no | `market-intel.md` exists and was read in the last 30 days |
| concept | `../../../plugins/content/poster/skills/poster-concept/SKILL.md` | yes | `concept.md` and `poster.json` exist |
| copy | `../../../plugins/content/poster/skills/poster-copy/SKILL.md` (with `../../../plugins/content/poster/skills/poster-arabic/SKILL.md` for Arabic) | no | `copy.md` exists |
| build | `../../../plugins/content/poster/skills/poster-layout/SKILL.md`, `../../../plugins/content/poster/skills/poster-visual/SKILL.md` when there is an image or logo | no | `poster.html` exists |
| check | `../../../plugins/content/poster/skills/poster-check/SKILL.md` | no | `check-report.json` has zero blockers and is newer than `poster.html` |
| review | `../../../plugins/content/poster/skills/poster-review/SKILL.md` | yes | `review.md` says `Verdict: ship` and `export/preview.png` exists |
| export | `../../../plugins/content/poster/skills/poster-export/SKILL.md` | no | the print PDF exists |

`poster_flow.py status posters/<slug>` shows where things stand. Use it after any interruption.

## Other requests

| He wants | Load |
|---|---|
| Think together on a poster angle & stress-test it out of 50 | `../../../plugins/content/poster/skills/poster-idea-lab/SKILL.md`, `../../../plugins/content/poster/skills/poster-market-intel/SKILL.md`, `../../../plugins/content/poster/skills/poster-stress-test/SKILL.md` |
| A poster about his own project or platform, read from the project itself | `../../../plugins/content/poster/skills/poster-project-scan/SKILL.md`, then the workflow |
| The same poster in other sizes, social crops, a second language, a dark version, headline tests | `../../../plugins/content/poster/skills/poster-variants/SKILL.md` |
| An existing poster checked | `../../../plugins/content/poster/skills/poster-check/SKILL.md` |
| A second opinion on a poster | `../../../plugins/content/poster/skills/poster-review/SKILL.md` |
| Help only with Arabic wording or typography | `../../../plugins/content/poster/skills/poster-arabic/SKILL.md` |
| A team to debate the direction before the three previews | `../../../plugins/content/poster/skills/poster-design-room/SKILL.md` |
| A team to debate and rank headlines | `../../../plugins/content/poster/skills/poster-hook-room/SKILL.md` |
| A moving version for stories, feeds and screens ("بوستر متحرك") | `../../../plugins/content/poster/skills/poster-motion/SKILL.md` |
| A reaction to a poster ("قديم", "مو ملفت", "أحسن وأكثر إبداع") | `../../../plugins/content/poster/skills/poster-feedback/SKILL.md` |
| A poster that belongs to a video campaign | `theme_bridge.py` in `../../../plugins/content/poster/skills/poster-theme-studio/SKILL.md`, then the workflow |
| A whole series of different posters (20, 30, more) | `../../../plugins/content/poster/skills/poster-series-studio/SKILL.md` |
| A panel of viewers to decide ship or fix | `../../../plugins/content/poster/skills/poster-launch-panel/SKILL.md` |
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
- Reply to him in Arabic: short, what is ready, what you need from him. Do not describe the machinery unless he asks.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool and the agents in this plugin, three or four at a time. When a result has a `files` list, write each entry to its path. Inputs for each one are in `../../../plugins/content/poster/workflows/README.md`.

- **Trend Scan** (`../../../plugins/content/poster/workflows/poster-trend-scan.js`): three scouts look at real posters, checkers reopen every link, one writer counts.
- **Polish Loop** (`../../../plugins/content/poster/workflows/poster-polish-loop.js`): review, fix, review again with a fresh reviewer, up to three rounds.
- **Deep Think & Theme Design** (`../../../plugins/content/poster/workflows/poster-theme-design.js`): Deep Thinking (`thinking-dossier.md`) -> Brand/Idea Theme Lock (`theme-lock.json`) -> 3 Theme-Locked Concepts -> Build (`bold`/`editorial`/`event`/`split`/`spotlight`/`type`/`index`/`micro`) & Theme Audit.
- **Idea Validation Pipeline** (`../../../plugins/content/poster/workflows/poster-idea-validation.js`): Deep Think + 4-angle Google Search intel -> source verify -> 2 Pre-Mortems + 3 Blind Judges (`/50`).
- **Team Room** (`../../../plugins/content/poster/workflows/team-room.js`): automated blind Round 1, anti-sycophancy Round 2, adaptive Devil's Advocate Round 3, and neutral Judge verdict (`poster-idea-court`, `poster-design-room`, `poster-hook-room`, `poster-launch-panel`).
- **Domain Pipeline** (`../../../plugins/content/poster/workflows/poster-flow.js`): Deep Think & Theme Lock -> 3 visual directions -> `poster-copywriter` word budget -> `poster-builder` HTML/checks/theme audit -> independent `poster-reviewer` gate.
- **Series Pipeline** (`../../../plugins/content/poster/workflows/poster-series.js`): batch campaign posters.

## Bundled Agents, MCP Tools & Workflows

- **Agents (`agents/`, 7):** `poster-trend-scout`, `poster-art-director`, `poster-idea-strategist`, `poster-concept-judge`, `poster-builder`, `poster-reviewer`, `poster-copywriter`.
- **MCP Servers (`.mcp.json`):**
  - `poster-tools` (8 tools): `poster_room_manage`, `poster_contrast_check`, `poster_size_spec`, `poster_concept_scorecard`, `poster_word_budget_check`, `poster_theme_extract`, `poster_theme_lock`, `poster_theme_audit`.
  - `poster-studio` (9 tools): `poster_flow_status`, `poster_build`, `poster_check`, `poster_preview`, `poster_print_pdf`, `poster_png`, `poster_motion`, `poster_picture_info`, `poster_evidence_age`.
  - `google-search`: `google_search`, `google_poster_inspiration`, `google_competitor_campaigns` (with `WebSearch` fallback).
- **Workflows (`workflows/`, 7):** `../../../plugins/content/poster/workflows/poster-trend-scan.js`, `../../../plugins/content/poster/workflows/poster-polish-loop.js`, `../../../plugins/content/poster/workflows/poster-theme-design.js`, `../../../plugins/content/poster/workflows/poster-idea-validation.js`, `../../../plugins/content/poster/workflows/team-room.js`, `../../../plugins/content/poster/workflows/poster-flow.js`, `../../../plugins/content/poster/workflows/poster-series.js`.

**When the tools are not in the chat** (the phone app and the web do not load them), any tool above runs from the shell: `node ../../../plugins/content/poster/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `poster-arabic`: `../../../plugins/content/poster/skills/poster-arabic/SKILL.md`
- `poster-brief`: `../../../plugins/content/poster/skills/poster-brief/SKILL.md`
- `poster-check`: `../../../plugins/content/poster/skills/poster-check/SKILL.md`
- `poster-concept`: `../../../plugins/content/poster/skills/poster-concept/SKILL.md`
- `poster-copy`: `../../../plugins/content/poster/skills/poster-copy/SKILL.md`
- `poster-deep-think`: `../../../plugins/content/poster/skills/poster-deep-think/SKILL.md`
- `poster-design-room`: `../../../plugins/content/poster/skills/poster-design-room/SKILL.md`
- `poster-export`: `../../../plugins/content/poster/skills/poster-export/SKILL.md`
- `poster-feedback`: `../../../plugins/content/poster/skills/poster-feedback/SKILL.md`
- `poster-hook-room`: `../../../plugins/content/poster/skills/poster-hook-room/SKILL.md`
- `poster-idea-lab`: `../../../plugins/content/poster/skills/poster-idea-lab/SKILL.md`
- `poster-launch-panel`: `../../../plugins/content/poster/skills/poster-launch-panel/SKILL.md`
- `poster-layout`: `../../../plugins/content/poster/skills/poster-layout/SKILL.md`
- `poster-market-intel`: `../../../plugins/content/poster/skills/poster-market-intel/SKILL.md`
- `poster-mood`: `../../../plugins/content/poster/skills/poster-mood/SKILL.md`
- `poster-motion`: `../../../plugins/content/poster/skills/poster-motion/SKILL.md`
- `poster-project-scan`: `../../../plugins/content/poster/skills/poster-project-scan/SKILL.md`
- `poster-review`: `../../../plugins/content/poster/skills/poster-review/SKILL.md`
- `poster-series-studio`: `../../../plugins/content/poster/skills/poster-series-studio/SKILL.md`
- `poster-stress-test`: `../../../plugins/content/poster/skills/poster-stress-test/SKILL.md`
- `poster-theme-studio`: `../../../plugins/content/poster/skills/poster-theme-studio/SKILL.md`
- `poster-variants`: `../../../plugins/content/poster/skills/poster-variants/SKILL.md`
- `poster-visual`: `../../../plugins/content/poster/skills/poster-visual/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `poster` plugin. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
