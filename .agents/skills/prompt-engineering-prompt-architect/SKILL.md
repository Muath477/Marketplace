---
name: prompt-engineering-prompt-architect
description: "Builds a complete prompt from a raw idea. Use for: اكتب لي برومبت, سو لي برومبت, رتب لي البرومبت, prompt engineering, write a prompt for."
---

# Prompt Architect

Turn a raw idea into a prompt that a capable stranger could follow without asking questions. A prompt is a briefing document, not a spell.

## Process

1. **Capture the job** in one sentence: who sends what in, what must come out, and what the output is used for. If any of the five intake answers below is missing and cannot be guessed safely, ask for it in one short round (at most three questions, each with a recommended answer).
2. **Pick the shape** from `references/prompt-anatomy.md`: single-turn task, extraction, classification, generation, analysis over a long document, or multi-step workflow.
3. **Draft** with the anatomy below. Keep sections that earn their place; delete the rest.
4. **Run the lint** on the draft: `python3 ../../../plugins/engineering/prompt-engineering/skills/prompt-eval/scripts/prompt_lint.py draft.txt`. Fix every error and read every warning.
5. **Colleague test**: reread the prompt as someone with no context. Mark every sentence that would make that person ask "what do you mean?" and rewrite it.
6. **Deliver** the prompt in one code block ready to copy, then a short list of the decisions made and the one thing to test first.

## Intake (five answers)

| Question | Why it matters |
|---|---|
| What is the task and its success condition? | Without a success condition nothing can be tuned |
| Who or what supplies the input, and how variable is it? | Decides whether examples and edge-case rules are needed |
| What exact output is needed and who or what consumes it? | A human reader and a JSON parser need different prompts |
| Which model and which surface (chat, API, agent)? | Changes length, format control and tool wording |
| What goes wrong today, if a prompt already exists? | Points straight at the rule that is missing |

## Anatomy

Use this order. Long documents go first, the question goes last.

1. **Documents or data** the task reads, each in its own tag with a source label.
2. **Context**: who the audience is, why the task exists, what the output feeds into.
3. **Task**: one clear verb and one deliverable.
4. **Rules**: each with its reason. A rule with a reason generalizes; a bare rule is followed literally and breaks at the edges.
5. **Examples**: three to five, varied, in `<example>` tags (see the `few-shot-examples` skill).
6. **Output format**: the exact shape, stated positively.
7. **Input slot**: the variable part, last, in its own tag.

## Writing rules

- State what to do, not only what to avoid. "Write plain paragraphs" beats "no markdown".
- Give the reason behind each constraint in half a sentence.
- Use one name for one thing. If the input is `<ticket>`, never call it "the message" later.
- Use XML tags when the prompt has three or more distinct sections; a two-line prompt needs none.
- Prefer a general instruction to think carefully over a rigid numbered thinking recipe, unless the steps are a real procedure.
- Ask for a quote or evidence first when answers must be grounded in a document.
- Allow "I don't know" explicitly when guessing is worse than abstaining.
- Be explicit about action: "make the change" instead of "can you suggest a change" when edits are wanted.
- Keep scope tight: say what is out of scope so the model does not add unrequested extras.
- No shouting capitals, no threats, no flattery. Calm and specific works better.

## Skeleton

```
<documents>
<document source="...">
...
</document>
</documents>

<context>
Who this is for, why it exists, what the output feeds into.
</context>

<task>
One verb, one deliverable.
</task>

<rules>
- Rule, because reason.
- Rule, because reason.
</rules>

<examples>
<example>
<input>...</input>
<output>...</output>
</example>
</examples>

<output_format>
Exact shape of the answer.
</output_format>

<input>
{{variable_part}}
</input>
```

## Hand-offs

- Output must be machine-readable: use `structured-output`.
- A prompt exists and misbehaves: use `prompt-debug`.
- A prompt exists and should be better: use `prompt-improve`.
- The prompt will run unattended or in an agent: use `system-prompts`, then `prompt-eval` to test it.
- Arabic or dialect output: use `arabic-prompts`.

## Additional resources

- `references/prompt-anatomy.md` - the anatomy per task shape, with a filled example for each
- `references/claude-models.md` - current Claude settings and wording changes (thinking, prefill, effort, literal following); read it when the target model is a Claude model

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
