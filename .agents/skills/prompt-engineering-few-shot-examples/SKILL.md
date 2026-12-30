---
name: prompt-engineering-few-shot-examples
description: "Designs the examples inside a prompt. Use for: أمثلة في البرومبت, سو لي أمثلة للبرومبت, الموديل ينسخ الأمثلة, few-shot, multishot."
---

# Few-Shot Examples

Examples are one of the strongest levers for format, tone and edge-case behavior, and one of the easiest to get wrong.

## Process

1. **Decide whether examples are needed.** Add them when the format is hard to describe, the tone must match a sample, or a decision boundary is subtle. Skip them when a clear sentence already settles it.
2. **List what the examples must teach**: format, tone, a hard distinction, an abstain case. One example per lesson, no more.
3. **Pick three to five** to start. Fewer for simple formats, more for fine distinctions.
4. **Make them different on purpose** (see the variation grid).
5. **Wrap them** in `<example>` tags inside `<examples>`, with the same inner tags every time.
6. **Add one framing line** saying the examples show the pattern and style, not content to copy.
7. **Test** with inputs unlike any example; if outputs echo example wording, increase variety or reduce the number.

## Variation grid

Cover at least these axes across the set:

| Axis | Spread to cover |
|---|---|
| Length | short, medium, long input |
| Difficulty | easy, ordinary, ambiguous |
| Outcome | each label or branch at least once, including "none" or "unknown" |
| Surface form | different phrasing, spelling, dialect, order of fields |
| Edge case | empty input, noisy input, conflicting signals |

Keep label frequency roughly balanced unless the real data is skewed on purpose; the model picks up on majority labels.

## Format

```
<examples>
<example>
<input>
...
</input>
<output>
...
</output>
</example>
<example>
<input>
...
</input>
<output>
...
</output>
</example>
</examples>
```

For chat-style tasks, show the full exchange. If the model reasons before answering, include the reasoning in the example in the same tags the real answer will use, so it learns both.

## Writing good examples

- Use realistic inputs taken from real data when possible, anonymized.
- Make every output exactly what you would accept in production; the model reproduces flaws too.
- Keep the order mixed. Put the most representative example last, since the last one tends to weigh more.
- Do not let all examples share an opening phrase or a length.
- Keep explanations out of the output slot unless the output should contain them.
- Place edge-case examples after the basic ones.

## Failure patterns

| Symptom | Cause | Fix |
|---|---|---|
| Output copies example wording | Too few or too alike | Add variety, add the framing line |
| Always picks the label seen most | Unbalanced examples | Rebalance |
| Format right, judgment wrong | Examples teach format only | Add hard cases with the reason in a rule |
| Quality drops on unusual input | No edge examples | Add one noisy and one empty case |
| Prompt too long | Too many examples | Remove those that teach nothing new; test each removal |

## Generating examples

When the person has no examples, draft a candidate set, then ask them to correct two or three of them. Their corrections are the real specification. Mark synthetic examples as synthetic and replace them with real ones as soon as real data exists.

## Hand-offs

- Examples for exact machine-readable output: `structured-output`.
- Measuring whether the examples helped: `prompt-eval`.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
