---
name: fahm-organize
description: "Turns a messy idea or many thoughts into one clear sentence, a few questions and a map drawing. Use for: رتب لي الفكرة, نظم أفكاري, الفكرة مشتتة, organize my idea."
---

# Organize

## Steps

1. Read everything the user gave: the message, files, voice notes as text, links.
2. Write the idea in one sentence a stranger understands.
3. Split it into three to five parts. Each part is one question the user wants answered, in their words.
4. Mark each question: known (the user already said it), to research, or to decide (only the user can answer).
5. Draw the map with `$iq-figures`: the sentence in the middle, the questions around it, colored by their mark.
6. Name the next step: `/iq` with the same slug for the research questions, or one question back to the user for a decision, with your recommended answer.

## Output

Write `iq-notes/<slug>/idea.md` with the sentence and the questions with their marks, and the map as `iq-notes/<slug>/idea.html` so the drawing shows. Show the sentence and the map first in the reply.

## Rules

- Keep the user's own words for the parts; do not add goals they did not state.
- One question back at most.

## On Codex and Gemini CLI

This skill comes from the `fahm` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/fahm/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/fahm/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
