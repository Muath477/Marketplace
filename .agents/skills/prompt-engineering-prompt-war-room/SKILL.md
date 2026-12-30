---
name: prompt-engineering-prompt-war-room
description: "Three writers compete on one prompt and a judge picks. Use for: غرفة البرومبت, ابغى أفضل برومبت بفريق, نافسوا على البرومبت, prompt war room, competing prompt drafts."
---

# Prompt war room ⚔️

One author writes a prompt that suits the author. Three drafters write three prompts, a red-teamer attacks them, and the test set decides. Use it for a prompt that matters: a system prompt, a production prompt, a prompt many people will reuse.

Read `../../../plugins/engineering/prompt-engineering/references/team-protocol.md` first. This skill adds the roster, the test step and the output.

## Inputs

- the goal, the model that will run the prompt, the input and output shape
- 10 or more real example inputs, or permission to build a test set
- `$prompt-engineering-prompt-architect` anatomy and `$prompt-engineering-prompt-eval` grading rules

## Roster

| Member | Stance |
|---|---|
| 🏛️ `architect` | The full anatomy: context, task, rules with reasons, examples, format. Completeness and clarity first. |
| ✂️ `minimalist` | The shortest prompt that still passes. Every sentence must earn its place; rules without a reason are cut. |
| 🧑‍🏫 `domain-user` | Writes as the person who will actually use the output. Starts from the real cases and the real mistakes. |
| 🗡️ `red-teamer` | Does not draft. Attacks: ambiguous wording, missing cases, injection, conflicting rules, inputs that break the format. Supplies adversarial test cases. |
| 🎯 `prompt-judge` (judge) | Outside the room. Decides from scores and attacks. |

The drafters are the three members who write; the red-teamer joins round 2 with attacks and cases. Use `room.py init` with all four so every seat has a file in every round.

## Question

"Which prompt passes the most real and adversarial cases with the least wording?"

## Criteria

1. Pass rate on the normal cases.
2. Pass rate on the adversarial cases the red-teamer wrote.
3. Format is exactly as required.
4. Length: shorter wins a tie.
5. Handles missing or odd input without inventing.

## Steps

1. Build or confirm the test set: normal cases, hard cases, edge cases, and a few cases where the right answer is to say "not enough information". Write the expected results before any run.
2. Run the protocol with the room folder `prompts/NAME/room/`. Round 1: each drafter writes a full prompt into their file under `## Position`; the red-teamer writes the attack plan and the adversarial cases. Round 2: every member attacks the other drafts.
3. Test: spawn one fresh sub-agent per draft. Each runs its draft over every case, normal and adversarial, and returns outputs only. Grade with the rules in `$prompt-engineering-prompt-eval` (code checks first, rubric second). Add the pass rates to the judge's inputs.
4. The judge writes `decision.md`: the winner, or a merge ("take A's rules and B's format"), with the scores. `## Needs Muath` asks only taste questions (tone, length).
5. If a merge was chosen, run the merged prompt through the test set once more. It ships only if it matches or beats the best single draft.
6. Run `prompt_lint.py` on the result, then `$prompt-engineering-prompt-auditor` for the independent verdict. Keep the test set next to the prompt.

## Rules

- The test set is written before any draft runs, so no draft is shaped to it.
- The judge sees scores and anonymized drafts, never names.
- A draft that wins on the normal cases but fails an injection case does not ship.
- Deliver the final prompt in one code block ready to copy.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
