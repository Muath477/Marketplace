---
name: iq-humanize
description: "Rewrites Arabic text so it reads as written by a person, not produced by a model, and scores what is left. Use for: أنسن النص, خلّه بشري, الكلام كأنه GPT, حسّن الصياغة, humanize this, make it sound human."
---

# humanize

Every sentence that reaches him passes through this, whether it is a section of a study page or a reply in chat. Read `../../../plugins/learning/iq/references/voice.md` first: that file is the target, this one is how to get there.

Model-written Arabic has a sound. It is not wrong, it is even, and evenness is the tell. Human writing is uneven: a sentence lands short, the next one explains, a third one turns.

## The tells, in the order they give a text away

1. **Even rhythm.** Every sentence the same length. Fix by breaking one in two and letting another run.
2. **The passive habit.** «تم تحديث الصفحة من قبل المطورين» instead of «حدّث المطورون الصفحة». Count every «تم» and «قام بـ» and rewrite each as a verb with a doer.
3. **Negative parallelism.** «ليس مجرد X بل Y». Say what X is and stop.
4. **Three adjectives in a row.** «سريع، آمن، وفعال». Keep the one that is true and drop the other two.
5. **The opener that says nothing.** «في عالمنا اليوم», «مما لا شك فيه», «بالتأكيد!», and any first line that restates the question.
6. **The closing wish.** «أتمنى أن يكون هذا مفيدًا», «في الختام».
7. **Template headings.** «مقدمة», «ملخص», «نظرة عامة» where the section already has a real name.
8. **Hype.** «ثورة في», «بكل سلاسة», «تجربة لا مثيل لها», «حلول مبتكرة».
9. **The bullet shape repeated.** «- **عنوان:** وصف» down the whole page, when a paragraph or a table would read better.
10. **Stiff connectors.** «علاوة على ذلك», «بالإضافة إلى ذلك» where «والسبب؟» or «الفكرة ببساطة» fits.
11. **Translated phrasing.** Arabic with English word order. Read it aloud in your head; if no one would say it, rewrite it.
12. **Hedging on a question that has an answer.** «من ناحية… ومن ناحية أخرى… يعتمد عليك». Give the answer and the one condition that would change it.

## How to work

1. Read the whole text once before touching it, so the rewrite keeps the argument and only changes how it sounds.
2. Fix the tells above in one pass, hardest first: rhythm, then passives, then the banned shapes.
3. Keep every fact, number, name and link exactly as they were. Humanizing changes the sentence, never the claim.
4. Read the result aloud in your head. Any sentence you stumble on is rewritten, not patched.
5. Report what changed in one short line, not a list of every edit.

## The score

Out of 50, five parts of ten: the first line answers outright, Arabic that moves, sentence rhythm, his voice, clarity. Under 35 means rewrite the weakest part before it goes out. Do not show him the number unless he asks for it.

## What this never does

- Never changes a quote, a source, a code sample or a figure label.
- Never shortens a text by dropping information. Dropping filler is not dropping information.
- Never adds warmth that was not there, and never adds a compliment to him.

## On Codex and Gemini CLI

This skill comes from the `iq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
