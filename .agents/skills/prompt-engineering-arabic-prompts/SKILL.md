---
name: prompt-engineering-arabic-prompts
description: "Writes prompts that keep a model in good Arabic or a Saudi dialect. Use for: برومبت عربي, خل الموديل يرد بلهجة سعودية, رد بالفصحى, Arabic prompt, Saudi dialect."
---

# Arabic Prompts

Arabic output quality depends on stating the register, showing it, and testing it by reading.

## Process

1. **Settle the audience and register**: who reads the output and which Arabic they expect (Saudi, Gulf, Egyptian, Levantine, MSA).
2. **Choose the prompt language** with the table below.
3. **State the register in one sentence and show it** with two or three examples written in that register.
4. **Define the mixed-language rule**: what stays in English (code, product names, units) and what is Arabic.
5. **Define the number and date rule** (Arabic-Indic or Western digits, Gregorian or Hijri, 12 or 24 hour).
6. **Test by reading** a sample of 20 outputs with a native reader; metrics do not catch an unnatural tone.

## Choosing the prompt language

| Situation | Prompt language |
|---|---|
| Complex logic, many rules, tools | English instructions, with Arabic examples and an explicit output-language rule |
| Short task, Arabic-first audience that will maintain the prompt | Arabic prompt is fine |
| Dialect-sensitive tone | Instructions in either language, but examples in the exact dialect |
| Output parsed by code | English keys and enums, Arabic only in free-text values |

Keep one language per instruction layer. Mixing sentence by sentence adds noise.

## Register control

```
<language>
Reply in natural Saudi dialect, the way a friendly Riyadh clinic receptionist speaks: short sentences, polite, no slang that sounds rude. Keep medical terms and brand names in their usual form. Do not switch to formal Arabic unless the user does.
</language>

<examples>
<example>
<input>ابغى احجز موعد بكرة</input>
<output>أبشر، أي وقت يناسبك بكرة؟ الصباح ولا المساء؟</output>
</example>
</examples>
```

Write the examples yourself in the target dialect or have a native reader correct them; the examples carry most of the register.

## Text direction and mixing

- Arabic with embedded English, numbers or URLs can render in a scrambled order in plain text. For text that goes into a UI, set the direction in the interface (`dir="rtl"`), not inside the model output.
- Ask the model not to insert directional control characters unless the destination needs them.
- Keep punctuation Arabic (، ؛ ؟) when the destination expects it, and say so.
- Do not let the model transliterate English terms into Arabic letters unless asked; state which terms stay in Latin script.

## Diacritics, numerals, names

- Diacritics: off by default; request them only for teaching or quoting text where they matter.
- Numerals: state Western (123) or Arabic-Indic (١٢٣) explicitly; the default varies by model and context.
- Names: keep the person's own spelling; ask the model to copy names exactly from the input.
- Dates: name the calendar and the format, for example "Gregorian, 24 November 2026".

## Tokens and length

Arabic usually costs more tokens per word than English. Budget for longer prompts and outputs, check truncation, and keep repeated Arabic blocks short.

## Evaluating Arabic output

- Build the test set from real user messages in the real dialect, including typos, missing hamza, and mixed English.
- Grade facts and format with code; grade naturalness by reading.
- Check that the output answers in the user's language and does not drift to English or formal Arabic mid-answer.
- Check dialect words the model should avoid because they belong to another region.

## Failure patterns

| Symptom | Fix |
|---|---|
| Answers in formal Arabic to a dialect message | Add the register sentence and dialect examples |
| Drifts into another dialect | Name the region, add examples, list words to avoid |
| Replies in English | State the output language in the rules and show an Arabic example |
| Garbled order of mixed text | Fix direction in the UI, not in the text |
| Stiff, translated-sounding tone | Replace instructions written as translation with examples written natively |
| Invented diacritics or wrong ones | Turn diacritics off unless needed |

## Hand-offs

- Chatbot system prompt: `system-prompts`.
- Testing dialect quality: `prompt-eval`.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
