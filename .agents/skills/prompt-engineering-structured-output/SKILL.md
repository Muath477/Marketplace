---
name: prompt-engineering-structured-output
description: "Gets reliable JSON or other structured output from a model. Use for: JSON من الموديل, مخرجات منظمة, الموديل يخرب الـ JSON, schema, structured output."
---

# Structured Output

When code reads the answer, a described format is not enough. Choose the strongest mechanism the platform offers, then validate anyway.

## Choose the mechanism

| Mechanism | Guarantee | Use when |
|---|---|---|
| Native structured outputs with a JSON schema | Output conforms to the schema | The API offers it for the chosen model; check the current docs |
| Tool call with an input schema | Arguments follow the schema closely | The platform supports tools; define one tool whose input is the desired object |
| Prompt-only format with an example | None | Quick experiments, chat surfaces |
| Prompt-only plus validation and retry | Probabilistic, then checked | Fallback when no native option exists |

Prefilling the start of the assistant turn is not supported on newer model generations. Use instructions, a schema, or a tool instead, and confirm the current behavior in the docs for the chosen model.

## Process

1. **Write the schema first**: field names, types, required or optional, allowed values, nullability.
2. **Decide the missing-value rule**: `null` for unknown, never a guess; empty array for none.
3. **Put the schema in the prompt** in plain words as well, with a reason per non-obvious field.
4. **Add one or two examples** including an all-null case.
5. **Separate reasoning from the answer** if reasoning helps: ask for it in one tag and the object in another, or use a dedicated reasoning field placed before the answer fields.
6. **Validate** the parsed result in code against the schema; reject and retry with the validation error appended.
7. **Log failures** and add them to the test set.

## Schema design rules

- Use closed enums instead of free text wherever the consumer branches on the value.
- Keep nesting shallow; deep nesting raises error rates.
- Name fields for meaning (`appointment_date`), not position (`field3`).
- Use ISO formats for dates and times, and state the timezone rule.
- Give numbers a unit in the field name or description.
- Do not ask for fields the code never reads.
- Add an `evidence` or `quote` field for extraction tasks that must be verifiable.

## Prompt fragment

```
<task>
Return one JSON object that matches the schema. Use null when the message does not state a value; never infer one.
</task>

<schema>
{
  "patient_name": "string or null",
  "preferred_date": "YYYY-MM-DD or null",
  "urgency": "one of: routine, soon, urgent",
  "evidence": "the exact words from the message that justify urgency"
}
</schema>

<output_format>
Only the JSON object, with no text before or after it.
</output_format>
```

## Validation loop (Python)

```python
import json
from jsonschema import validate, ValidationError

def read_object(model_text, schema):
    data = json.loads(model_text)
    validate(data, schema)
    return data

def ask_with_retry(call_model, prompt, schema, max_tries=3):
    last_error = ""
    for _ in range(max_tries):
        text = call_model(prompt + last_error)
        try:
            return read_object(text, schema)
        except (json.JSONDecodeError, ValidationError) as error:
            last_error = "\n\nYour last answer was invalid: " + str(error)
    raise ValueError("no valid answer after retries")
```

## Failure patterns

| Symptom | Fix |
|---|---|
| Text around the JSON | Native structured output, or "only the JSON object" plus strip code fences in code |
| Trailing commas, unquoted keys | Native structured output, or validate and retry |
| Invented values for missing fields | State the null rule, add an all-null example |
| Wrong enum spelling | Closed list in the schema, repeat it in the rule |
| Truncated output | Raise the output limit, shrink the schema, split into two calls |
| Arabic text escaped as codes | Parse with a standard JSON parser; keep `ensure_ascii=False` when writing it back |

## Hand-offs

- Examples that teach the format: `few-shot-examples`.
- Measuring field-level accuracy: `prompt-eval`.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
