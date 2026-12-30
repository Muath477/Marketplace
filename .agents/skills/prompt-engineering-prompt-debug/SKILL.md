---
name: prompt-engineering-prompt-debug
description: "Fixes a prompt that gives wrong or inconsistent answers. Use for: البرومبت ما يشتغل, الموديل يطلع كلام غلط, الرد مو بالشكل المطلوب, prompt not working, model ignores my instruction."
---

# Prompt Debug

Treat a misbehaving prompt like a bug: reproduce, shrink, hypothesize, change one thing, re-test.

## Process

1. **Collect evidence**: the full prompt, three or more failing inputs with the actual outputs, and what the right output would have been. One failure is an anecdote; three show a pattern.
2. **Collect passing cases** too. A fix that breaks them is not a fix.
3. **Freeze a test set**: the failing and passing cases, written down before any edit.
4. **Classify the failure** with the table below.
5. **Rank hypotheses**: most likely and cheapest to test first.
6. **Change one thing**, re-run the whole test set, record the result.
7. **Stop when the set passes** and add each fixed failure to the set permanently so it cannot regress.

## Symptom to likely cause

| Symptom | Likely cause | First thing to try |
|---|---|---|
| Ignores an instruction | Buried in a long prompt, contradicted elsewhere, or phrased as a negative | Move it near the end of the rules, state it positively, remove the conflict |
| Follows an instruction too literally | Bare rule with no reason | Add the reason and the boundary of the rule |
| Wrong format sometimes | Format described loosely, no example | Describe the exact shape, add one example, or use a schema |
| Invents facts | No source given, or no permission to abstain | Supply the source, ask for supporting quotes first, allow "not stated" |
| Answers differ run to run | Ambiguous task, open choices | Pin the choices: closed label set, fixed field list, tie-break rule |
| Too long or too chatty | No length target, or prompt itself is verbose | State the length and what to skip, say what the reader needs |
| Too short or shallow | No stated depth, task looks trivial | State the depth and the parts that must be covered |
| Does extra work | Scope not stated | Add what is out of scope |
| Refuses or hedges | Request reads as risky out of context | Add legitimate context and purpose truthfully |
| Mixes up input and instructions | No separation, input contains instruction-like text | Wrap input in a tag, say that its content is data |
| Examples copied too closely | Examples too similar or too few | Vary them, add a line that they show style not content |
| Works on short inputs, fails on long | Position of the question, attention spread | Put long data first and the question last, ask for quotes first |
| Good in chat, bad through the API | Different system prompt, temperature or truncation | Compare the exact messages and settings in both |

## Discipline

- Never edit two things at once; the result cannot be attributed.
- Never trust a fix verified on one input.
- Read the model's own account when useful: ask it which instruction it followed and why, then treat the answer as a clue, not proof.
- If three focused edits do not help, question the task design: split it into a chain, add a tool or retrieval, or move the logic to code.
- Record each trial in a small table: change, cases passing before, cases passing after.

## Output format

```
Failure pattern: one sentence.
Most likely cause: one sentence with the sentence in the prompt that shows it.
Fix tried: the single change.
Result: n of m cases pass (before n0 of m).
Next: the next hypothesis, or "done".
```

## Hand-offs

- Need a systematic comparison of versions: `prompt-eval`.
- Format failures that need a guarantee: `structured-output`.
- Failures that come from the examples: `few-shot-examples`.
- A prompt that worked on an older Claude model and not on a newer one: `../../../plugins/engineering/prompt-engineering/skills/prompt-architect/references/claude-models.md`.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
