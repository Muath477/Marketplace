---
name: prompt-engineering-prompt-eval
description: "Measures if a prompt works and if the new version is better. Use for: قيّم البرومبت, قارن بين نسختين, اختبر البرومبت, prompt eval, A/B test prompts."
---

# Prompt Eval

A prompt is better only if a fixed set of cases says so. Impressions from one good output do not count.

## Process

1. **Write success criteria** before anything else: what a correct output is, in checks a stranger could apply.
2. **Build the test set**: 20 to 50 cases to start, drawn from real inputs. Include typical cases, hard cases, edge cases (empty, noisy, long, off-topic), and cases where the right behavior is to refuse or abstain.
3. **Write expected results** for each case: an exact answer, a set of must-have facts, or a rubric.
4. **Pick the grader** from the table below.
5. **Run the baseline** (current prompt) and store raw outputs.
6. **Run the candidate** on the same cases with the same settings.
7. **Compare per case**, not only in total: list cases that flipped from pass to fail, since those are regressions.
8. **Report** numbers, the regressions, and a decision.

## Graders

| Task | Grader | Notes |
|---|---|---|
| Classification, extraction, fixed fields | Code: exact match or field-level match | Fastest and most trustworthy |
| Output with required facts or forbidden content | Code: contains, not contains, regex | Cheap and stable |
| Format checks | Code: parse and validate against a schema | Use for JSON, XML, length limits |
| Open-ended quality | Rubric graded by a judge model | See judge rules below |
| Tone, taste, dialect naturalness | Human reading of a sample | Read at least 20 outputs; metrics miss this |

## Judge model rules

- Grade one criterion per call, with a short written rubric and a defined scale.
- Ask for the reasoning first, then the score, in separate tags.
- Allow an "unclear" verdict.
- Use a judge that is at least as capable as the model being graded.
- Shuffle the order when comparing two outputs side by side, since position bias exists.
- Spot-check 10 percent of judge verdicts by hand and keep a record of agreement.

## Comparing versions fairly

- Same cases, same model, same settings, same number of runs.
- Run each case at least three times when sampling is on, and report the pass rate per case.
- Change one thing between versions.
- Keep a held-out set that is never used while tuning, and check it once at the end.
- A gain smaller than the run-to-run noise is not a gain.

## Report format

```
Set: 40 cases (28 typical, 8 hard, 4 edge)
Baseline v1: 31/40 pass (77.5%)
Candidate v2: 35/40 pass (87.5%)
Regressions: case 12, case 27
Fixed: cases 3, 8, 15, 19, 22, 30
Decision: ship v2 after fixing case 12; add 12 and 27 to the permanent set
```

## Linter

Run a fast structural check before any model run:

```bash
python3 ../../../plugins/engineering/prompt-engineering/skills/prompt-eval/scripts/prompt_lint.py prompt.txt
```

It reports unbalanced XML tags, leftover markers, vague wording, stacked negatives, shouting capitals, conflicting length requests, a missing output format, and notes on missing examples or reasons. Exit code 1 means at least one error. Treat warnings as questions to answer, not rules to obey.

## Test set file

Keep cases in a simple table so code can read them:

```
id,input,expected,kind
1,"I want to move my appointment to Sunday",booking,typical
2,"",other,edge
3,"Is it safe to take this with my other tablets?",medical,hard
```

## Hand-offs

- A failing case needs diagnosis: `prompt-debug`.
- Independent grading of a prompt by an agent that did not write it: the `prompt-auditor` agent.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
