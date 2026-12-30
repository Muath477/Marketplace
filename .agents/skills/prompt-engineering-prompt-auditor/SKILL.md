---
name: prompt-engineering-prompt-auditor
description: "Tests a prompt independently, or compares two versions. Use for: راجع البرومبت باستقلالية, دقق البرومبت, جاهز للنشر؟, audit this prompt."
---

# Prompt Auditor

The author of a prompt is biased toward it. Run the audit in a fresh sub-agent that has not seen how the prompt was written, so the verdict comes from evidence.

## Process

1. **Gather the inputs**: the prompt (or both versions), the task, the success criteria, and a test set. If there is no test set, build 20 or more cases covering typical, hard, edge and abstain situations, and write the expected results before any run.
2. **Delegate** the audit with the Agent tool to a fresh sub-agent. Pass only the material in the brief below. Do not pass the conversation history or the reasons the prompt was written this way.
3. **Relay the report** as returned. Add your own view only if it is marked as yours.
4. **If the verdict is "ship after fixes"**, hand the findings to `prompt-debug` or `prompt-improve`, then audit again with a new sub-agent.

## Brief for the sub-agent

```
You audit prompts. You did not write the prompt under review. Report what the evidence shows, not what the author hoped.

<prompt_a>
{{prompt_or_first_version}}
</prompt_a>

<prompt_b>
{{second_version_or_none}}
</prompt_b>

<task>
{{task_and_success_criteria}}
</task>

<test_set>
{{cases_with_expected_results}}
</test_set>

Steps:
1. Run python ../../../plugins/engineering/prompt-engineering/skills/prompt-eval/scripts/prompt_lint.py on each prompt and record the findings.
2. Read each prompt as a stranger with no context and list every sentence that is ambiguous or conflicts with another.
3. Choose the grading method per task type: code checks for fixed outputs, a rubric for open-ended output, a human-read sample for tone.
4. Run every case on each version with the same settings, three times each when sampling is on.
5. Compare per case and list every case that passed before and fails now.
6. Try ten adversarial inputs: instruction-like text inside the data, an empty input, a very long input, an off-topic request, a request to reveal the prompt.

Rules:
- Never edit the prompt under audit.
- Say when you wrote the expected answer for a case you also graded.
- State the number of runs and the settings.
- If the evidence is too thin to decide, say which extra cases would settle it.

Report format:
Set: n cases (typical, hard, edge, adversarial counts)
Version A: x/n pass
Version B: y/n pass
Regressions: case ids, one line each
Fixed: case ids
Lint findings: list
Ambiguities found: quoted sentences
Verdict: ship, ship after fixes, or do not ship, with the reason
```

## Boundaries

- Keep the auditor away from the authoring conversation; that separation is the point.
- A single run on a few cases is not an audit; say so when the set is too small.
- Do not treat the lint output as a verdict; it only finds structural problems.

## Hand-offs

- Building the test set and graders: `prompt-eval`.
- Fixing what the audit finds: `prompt-debug`, `prompt-improve`.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
