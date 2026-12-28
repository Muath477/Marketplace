# Fahm

The front door of the `muath-iq` marketplace. Bring a messy idea, a topic, a file or a link: Fahm organizes it, `iq` researches and explains it with drawings, and it ends with the gist in three lines.

Start with `/fahm`.

## What's new in 1.1.0

- `fahm-question-ladder` skill and workflow: a vague question becomes a ladder of small questions, simplest first. Each rung goes to `iq` or `eli12`, three refuters vote on every answer, and only what survives reaches the gist. Ends with a three-situation mini quiz.
- A small tool server, `fahm-tools`: `build_question_ladder` splits a question into what, why, how, who and limits rungs; `check_gist_length` checks the gist is three short lines.
- Two settings: reply language (`ar`, `en`, `both`) and depth (`quick`, `standard`, `deep`).
- Two eval cases under `evals/`.

| Skill | Does |
|---|---|
| `fahm` | picks the job and the plugin for it |
| `organize` | a messy idea becomes one sentence, a few questions and a map |
| `fahm-question-ladder` | a vague question becomes a ladder of checked answers, the gist and a mini quiz |
| `gist` | three lines and one drawing: what it says, why it matters, what to do |
| `pick-tools` | which partners to keep or add now |

Agent: `gist-writer`. Workflows: `fahm-question-ladder`, `gist-and-check`.

Needs `iq` and `eli12` from the same marketplace. Partner plugins are optional.

Author: Muath Al-Mutairi. License: MIT. Partner plugins belong to their authors.

## Install

```text
/plugin install fahm --marketplace Muath477/Marketplace
```
