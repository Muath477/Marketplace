---
name: prompt-engineering-prompt-clinic
description: "A team debates why a prompt fails. Use for: عيادة البرومبت, البرومبت ما يشتغل ليش, الموديل يتجاهل التعليمات, prompt clinic, why does my prompt fail."
---

# Prompt clinic 🩺

When a prompt fails there are usually several plausible causes. A team that defends competing theories and tries to disprove each other finds the real one faster than one diagnostician who falls for the first idea.

Read `../../../plugins/engineering/prompt-engineering/references/team-protocol.md` first. This extends `$prompt-engineering-prompt-debug`, which still owns the one-change-at-a-time repair.

## Inputs

- the failing prompt
- three or more failing cases with the output the prompt gave and the output expected
- two or three cases where it works

## Roster

| Member | Stance |
|---|---|
| 📝 `wording-theory` | The wording is the cause: ambiguity, conflicting rules, a missing case, a vague word. |
| 🧱 `structure-theory` | The structure is the cause: instructions buried in the middle, no tags, input mixed with rules, a missing output format, examples that pull the wrong way. |
| ⚙️ `model-theory` | The task or the model is the cause: the task needs reasoning or tools the prompt does not give, the context is too long, the model has a known habit the prompt fights. |
| 🎯 `chief-diagnostician` (judge) | Outside the room. |

## Question

"What is the most likely cause of the failures, and which single change should be tested first?"

## Criteria

1. Explains every failing case, not just some.
2. Also explains why the working cases work.
3. Predicts a result that a test can confirm or break.
4. The proposed change is one change.
5. Does not break the working cases.

## Steps

1. Run the protocol with the room folder `prompts/NAME/clinic/`. In round 1 each member writes their theory under `## Position`, the evidence from the cases under `## Reasons`, and the test that would disprove their own theory under `## Risks`.
2. In round 2 each member names which failing case their rival theories cannot explain.
3. The judge's `## Decision` ranks the theories and names the one change to try first, with the prediction that proves or kills it. `## Dissent` keeps the strongest competing theory for later.
4. Hand off to `$prompt-engineering-prompt-debug`: apply the first change alone, run the failing and the working cases, and record the result. If the prediction fails, the next theory is tried, and so on, each as one change.
5. When the failures are gone, run `$prompt-engineering-prompt-auditor` for the independent check.

## Rules

- Two changes at once is never allowed, because nobody learns which one worked.
- A theory that explains only some of the failing cases cannot win.
- Keep the losing theories in `decision.md`. They are the next steps if the first fix is partial.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
