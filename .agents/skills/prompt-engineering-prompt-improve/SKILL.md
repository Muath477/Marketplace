---
name: prompt-engineering-prompt-improve
description: "Makes an existing prompt clearer and shorter with the same intent. Use for: حسّن البرومبت, عدّل البرومبت, البرومبت ضعيف, improve this prompt, rewrite my prompt."
---

# Prompt Improve

Improve a prompt the person already has. Preserve intent and voice; change only what a test or a clear defect justifies.

## Process

1. **Read the prompt twice.** First as the model: what would I do with this literally? Then as the owner: what did they want?
2. **State the intent** back in one sentence. If two readings are plausible, ask which one is right before rewriting.
3. **Run the lint**: `python3 ../../../plugins/engineering/prompt-engineering/skills/prompt-eval/scripts/prompt_lint.py prompt.txt` and use its findings as a starting list, not a verdict.
4. **Audit** with the checklist below and note each defect with the sentence that shows it.
5. **Rewrite** fixing the defects. Keep what already works.
6. **Show the diff** as a table, then the full new prompt in one code block.
7. **Name the test**: the two or three inputs most likely to reveal whether the rewrite is better, so the person can check instead of trusting.

## Audit checklist

| Defect | Sign | Fix |
|---|---|---|
| Vague task | "help with", "handle", "improve" with no deliverable | One verb, one deliverable |
| Missing audience or purpose | Output is generic | Add a context line: who reads it, what it feeds |
| Bare rules | "Never X" with no reason | Add the reason in half a sentence |
| Conflicting rules | "Be brief" plus "explain thoroughly" | Decide priority, state it |
| Negative framing | A list of don'ts | Say what to do instead |
| Unspecified output | Format left to chance | Describe the exact shape |
| Mixed sections | Instructions, data and examples run together | Separate with consistent tags |
| Inconsistent naming | Same thing called three names | One name everywhere |
| Examples that overfit | All examples look alike | Vary length, difficulty, edge cases |
| Over-forceful tone | Capitals, "CRITICAL", "you MUST" everywhere | Calm, specific wording; keep emphasis for one real exception |
| Rigid thinking recipe | Ten numbered micro-steps for a simple task | One line asking for careful reasoning, or remove |
| Bloat | Repeated rules, filler, backstory with no effect | Delete; shorter prompts are easier to debug |
| Missing escape hatch | Model must always answer | Allow "unknown" or "not in the document" |

## Output format

```
Intent: one sentence.

| # | Before | After | Why |
|---|---|---|---|
| 1 | quoted fragment | rewritten fragment | one-line reason |

Improved prompt:
(code block)

Test it on: input A, input B, input C.
```

## Boundaries

- Do not add capabilities the person did not ask for.
- Do not change the output format if downstream code parses it, unless the person agrees and the parser is updated.
- If the real problem is not the prompt (missing data, wrong model, a task better done with code), say so plainly.
- If the rewrite is longer, justify each addition; improvement is usually shorter and clearer.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
