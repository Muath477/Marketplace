---
name: iq-explain
description: "Turns research or attached material into sections that explain the topic with drawings first. Use for: اشرح لي, بسّط الموضوع, حوّل الملاحظات لشرح, explain this, write the sections."
---

# explain

Write the sections of the page. Read `../../../plugins/learning/iq/references/voice.md` first; this skill is the shape, that file is the voice.

## The shape of one section

Every section is the same four moves, in this order:

1. **الزبدة** — one or two lines that answer the section's question outright. If he reads only this line, he still gained something true.
2. **الرسمة** — the drawing, when the idea has a shape: a flow, a hierarchy, a sequence, a state machine, a cycle, a layout, the anatomy of one line. Three flat facts are a list, not a drawing. Call `$iq-figures` for the rules.
3. **الآلية** — how it actually works, in paragraphs of two to four lines. One everyday analogy where the idea is abstract, then drop the analogy and be precise.
4. **ليش يهمّك** — one line on what this changes for him, or what breaks without it.

A section that cannot fill الزبدة in one line is two sections, or it is not a section.

## Across the page

- Five to eight sections. Fewer means the topic was thin; more means it should have been split.
- Two to four drawings for the whole page, not one per section by reflex.
- When the topic has code or syntax, give **one line of real code per section at most**, with its parts labelled. He asked for syntax and logic in very small amounts — keep that promise.
- A comparison belongs in a table, not in prose.
- The most common mistake on this topic gets its own short block, once per page.
- Optional depth goes in a collapsed block so the main line stays short.

## What never goes in

- Tasks, projects, exercises, "try this yourself", homework. He understands by reading; the page is not a course.
- A quiz or flashcards, unless he asked for them by name.
- A paragraph longer than four sentences.
- Filler: «في عالمنا اليوم», «ثورة في», «بكل سلاسة», «تجربة لا مثيل لها», «مقدمة», «في الختام», «أتمنى أن يكون هذا مفيدًا».
- Negative parallelism («ليس مجرد X بل Y») and three-adjective lists («سريع، آمن، وفعال»).

## Writing it down

Write each section into `iq-notes/<slug>/parts/`, one file per section, so a section can be rewritten without touching the rest. `$iq-page` joins them.

## On Codex and Gemini CLI

This skill comes from the `iq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
