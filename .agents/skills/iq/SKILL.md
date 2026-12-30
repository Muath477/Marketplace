---
name: iq
description: "Start here to study any topic: researches it in depth, explains it with drawings, and ends with the sources. Use for: ادرس لي, اشرح لي الموضوع, ابحث واشرح, سو لي دليل, iq, study this topic, research and explain."
---

> Paths that start with `../../../plugins/learning/iq` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# iq

One plugin for studying a topic properly: research it from real sources, explain it the way Muath understands best, and end the page with the resources.

The method in one line: **answer first, then a drawing, then the one line of code or the one mechanism that makes it click, then why it matters.** No tasks, no projects, no exercises to solve — he understands by reading and looking.

## Step 1: pick the skill

| He wants to... | Skill |
|---|---|
| Study or understand a topic (the default for any topic name) | run the pipeline below, starting with `../../../plugins/learning/iq/skills/research/SKILL.md` |
| Search the web and build a verified source list only | `../../../plugins/learning/iq/skills/research/SKILL.md` |
| Explain something he already has notes or files for | `../../../plugins/learning/iq/skills/explain/SKILL.md` |
| Add or fix a drawing | `../../../plugins/learning/iq/skills/figures/SKILL.md` |
| Make text sound written by a person, not a model | `../../../plugins/learning/iq/skills/humanize/SKILL.md` |
| Build and publish the page | `../../../plugins/learning/iq/skills/page/SKILL.md` |
| Check a finished page before he reads it | `../../../plugins/learning/iq/skills/check/SKILL.md` |

## The pipeline

1. `../../../plugins/learning/iq/skills/research/SKILL.md` — search, open the real pages, write `notes.md` and `sources.json`.
2. `../../../plugins/learning/iq/skills/explain/SKILL.md` — turn the notes into sections: الزبدة, the drawing, the mechanism, why it matters.
3. `../../../plugins/learning/iq/skills/figures/SKILL.md` — draw each diagram as inline SVG that reads right to left.
4. `../../../plugins/learning/iq/skills/humanize/SKILL.md` — read every section back and take out what sounds model-written.
5. `../../../plugins/learning/iq/skills/page/SKILL.md` — build `index.html` from the template and publish it as an artifact. Resources are the last section, always.
6. `../../../plugins/learning/iq/skills/check/SKILL.md` — measure the page in a real browser, fix what it reports, then hand it over.

A request that names only research stops after step 1. A request to explain attached files skips step 1 and starts at `../../../plugins/learning/iq/skills/explain/SKILL.md`.

## Shared facts

- Working files live in `iq-notes/<slug>/` in the working folder: `notes.md`, `sources.json`, `parts/`, `index.html`. The slug is short lowercase English with hyphens.
- Read `../../../plugins/learning/iq/references/voice.md` before writing any Arabic text for him. It is the voice, not a suggestion.
- The page template is `../../../plugins/learning/iq/references/page-template.html`. Never rebuild the shell from scratch.
- The check script is `python3 ../../../plugins/learning/iq/scripts/check_page.py <file-or-url>`.
- Today's date matters. Research with the current year and print the date on the page.

## What this plugin never does

- No tasks, no projects, no "try it yourself" blocks, no homework. He reads and understands; exercises waste the page.
- No quiz and no flashcards unless he asks for them by name.
- No invented link, number, date, version or quote. A claim the research did not find does not go on the page.
- No long paragraph. Four sentences is the ceiling, two is better.
- No emoji, no section headings like «مقدمة» or «في الختام», no closing line that wishes him well.

## Language

- Everything he reads is Arabic: white, conversational, active verbs. A technical term appears once in English between brackets, then in Arabic.
- Search in English, because the sources are richer. The page stays Arabic unless he asks otherwise.
- Latin digits everywhere. Code, commands, paths and formulas stay left to right.

## The team

The one who writes never judges. Four agents, each with one job:

| Agent | Does | Never |
|---|---|---|
| `../../../plugins/learning/iq/agents/topic-researcher.md` | researches one angle and returns claims with links | writes the guide |
| `../../../plugins/learning/iq/agents/section-writer.md` | writes one section from the notes | searches, or judges its own work |
| `../../../plugins/learning/iq/agents/voice-auditor.md` | finds where the Arabic sounds model-written, and scores it | rewrites |
| `../../../plugins/learning/iq/agents/fact-checker.md` | opens each cited page and says whether it supports the claim | sees the notes that produced the claim |

Run them a few at a time with the Agent tool: the researchers together, then the writers together, then the voice auditor and the fact checker together.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name with `plugin_dir` set to this plugin's folder. Without it, follow the same steps with the Agent tool.

- `../../../plugins/learning/iq/workflows/study-topic.js` — five angles researched at once, five sections written, then the voice audit and the fact check together. About eleven agent runs.
- `../../../plugins/learning/iq/workflows/page-check.js` — the script, the voice audit and every cited source on a finished page. Changes nothing. Four runs.

Inputs are in `../../../plugins/learning/iq/workflows/README.md`.

## Done means

- Every number, date and claim on the page came from a source that was opened in this session.
- Every section has its الزبدة line, and every idea that has a shape has a drawing.
- The last section is the resources, and every link in it was opened and works.
- `check_page.py` reported no error, and the voice auditor scored the text 35 or more out of 50.
- He was told in one line that sharing the page is his step.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `check`: `../../../plugins/learning/iq/skills/check/SKILL.md`
- `explain`: `../../../plugins/learning/iq/skills/explain/SKILL.md`
- `figures`: `../../../plugins/learning/iq/skills/figures/SKILL.md`
- `humanize`: `../../../plugins/learning/iq/skills/humanize/SKILL.md`
- `page`: `../../../plugins/learning/iq/skills/page/SKILL.md`
- `research`: `../../../plugins/learning/iq/skills/research/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `iq` plugin. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
