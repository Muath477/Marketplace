---
name: iq
description: "Start here to study any topic: researches it in depth, explains it with drawings, and ends with the sources. Use for: ادرس لي, اشرح لي الموضوع, ابحث واشرح, سو لي دليل, iq, study this topic, research and explain."
---

# iq

One plugin for studying a topic properly: research it from real sources, explain it the way Muath understands best, and end the page with the resources.

The method in one line: **answer first, then a drawing, then the one line of code or the one mechanism that makes it click, then why it matters.** No tasks, no projects, no exercises to solve — he understands by reading and looking.

## Settings

- Page language: ${user_config.reply_language}. `ar` writes the page and replies in Arabic, `en` in English, `both` keeps the Arabic page with each English term beside it.
- Depth: ${user_config.depth}. `quick` researches three questions, `standard` five, `deep` seven and runs `iq-deep-study` so three fact checkers vote on every claim.

## Step 1: pick the skill

| He wants to... | Skill |
|---|---|
| Study or understand a topic (the default for any topic name) | run the pipeline below, starting with `iq:research` |
| Study a topic in depth, every claim voted on by three fact checkers | `iq:iq-deep-study` |
| Search the web and build a verified source list only | `iq:research` |
| Explain something he already has notes or files for | `iq:explain` |
| Add or fix a drawing | `iq:figures` |
| Make text sound written by a person, not a model | `iq:humanize` |
| Build and publish the page | `iq:page` |
| Check a finished page before he reads it | `iq:check` |

## The pipeline

1. `iq:research` — search, open the real pages, write `notes.md` and `sources.json`.
2. `iq:explain` — turn the notes into sections: الزبدة, the drawing, the mechanism, why it matters.
3. `iq:figures` — draw each diagram as inline SVG that reads right to left.
4. `iq:humanize` — read every section back and take out what sounds model-written.
5. `iq:page` — build `index.html` from the template and publish it as an artifact. Resources are the last section, always.
6. `iq:check` — measure the page in a real browser, fix what it reports, then hand it over.

A request that names only research stops after step 1. A request to explain attached files skips step 1 and starts at `iq:explain`.

## Shared facts

- Working files live in `iq-notes/<slug>/` in the working folder: `notes.md`, `sources.json`, `parts/`, `index.html`. The slug is short lowercase English with hyphens.
- Read `${CLAUDE_PLUGIN_ROOT}/references/voice.md` before writing any Arabic text for him. It is the voice, not a suggestion.
- The page template is `${CLAUDE_PLUGIN_ROOT}/references/page-template.html`. Never rebuild the shell from scratch.
- The check script is `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/check_page.py <file-or-url>`.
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
| `iq:topic-researcher` | researches one angle and returns claims with links | writes the guide |
| `iq:section-writer` | writes one section from the notes | searches, or judges its own work |
| `iq:voice-auditor` | finds where the Arabic sounds model-written, and scores it | rewrites |
| `iq:fact-checker` | opens each cited page and says whether it supports the claim | sees the notes that produced the claim |

Run them a few at a time with the Agent tool: the researchers together, then the writers together, then the voice auditor and the fact checker together.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name with `plugin_dir` set to this plugin's folder. Without it, follow the same steps with the Agent tool.

- `iq:study-topic` — five angles researched at once, five sections written, then the voice audit and the fact check together. About eleven agent runs.
- `iq:page-check` — the script, the voice audit and every cited source on a finished page. Changes nothing. Four runs.
- `iq:iq-deep-study` — the topic broken into questions, one researcher per question, three fact checkers voting on every claim, sections written blind in parallel, up to three voice rounds, then the outline with «المصادر» last. Launched by the `iq-deep-study` skill. About fifteen runs at standard depth.

## Tools

The `iq-tools` server does the counting so no agent has to:

- `mcp__plugin_iq_iq-tools__format_source_list` numbers the sources, merges duplicate links, flags a missing title, purpose or date, and returns `sources.json` rows plus the HTML list for «المصادر».
- `mcp__plugin_iq_iq-tools__find_duplicate_claims` groups claims that say the same thing in other words, Arabic or English.
- `mcp__plugin_iq_iq-tools__estimate_reading_level` measures sentence length, long words and paragraphs over the four-sentence ceiling.

## Output style

`iq-study` (pick it with `/output-style`) makes every reply in the session follow the iq order: answer first, drawing, mechanism, why it matters, sources last.

Inputs are in `${CLAUDE_PLUGIN_ROOT}/workflows/README.md`.

## Done means

- Every number, date and claim on the page came from a source that was opened in this session.
- Every section has its الزبدة line, and every idea that has a shape has a drawing.
- The last section is the resources, and every link in it was opened and works.
- `check_page.py` reported no error, and the voice auditor scored the text 35 or more out of 50.
- He was told in one line that sharing the page is his step.
