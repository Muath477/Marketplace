---
name: ui-ux-code-gate
description: "Final check before code is handed over: length, syntax, logic, scope, readability. Use for: راجع الكود, الكود طويل, قصّر الكود, code gate, scope card."
---

# Code gate

Muath describes his programming level as weak to good, and people review what he gets. So the code must be short, plain, correct, and contain only what he asked for. Nothing unknown, nothing extra, nothing a reviewer has to wonder about.

This skill is a gate. Code is not handed over until every step below is done, in order. Each step has an exit check; if the check fails, go back, never skip ahead.

## The five promises

1. **Only what was asked.** Every file, function, option, dependency and line traces to a sentence of the task. Anything else is a suggestion in the reply, never in the code.
2. **Short.** Limits are numbers, not feelings: see `references/code-limits.md`. Over the limit means split or cut.
3. **Plain.** A reader at weak-to-good level reads each function once and explains it. No clever one-liners, no stacked abstractions.
4. **Correct.** It was run: a normal, an edge and an invalid input, plus the parser, compiler, linter or tests the language has.
5. **Checked by someone who did not write it.** Independent reviewers, then a debate, then a packet a person can verify in minutes.

## Step 0: scope card (before any code)

Create it next to the code, never inside Muath's own project folder until he approves:

```bash
python3 ../../../plugins/design/ui-ux/skills/code-gate/scripts/code_gate.py scope-template --out scope.json
```

Fill every field:
- `task`: one or two sentences, in Muath's own words, of what he asked.
- `allowed_files`: each file or glob with the reason it must exist ("the login page the task asked for").
- `allowed_dependencies`: each package with the requirement that needs it. The default is none: the standard library and what the project already uses.
- `max_code_lines`: the budget for the whole change. Start small: a script 80, one page 120, a small feature 250. A bigger number needs a reason in the reply.
- `not_doing`: what a helpful assistant might add but the task did not ask for (extra options, a settings file, logging, caching, an admin page, a second language, tests beyond the task, a README).

Show Muath the card in Arabic in five lines or fewer. For a change that touches more than one file, wait for his yes. For a one-file fix, say the card in one line and continue. If the task is unclear, ask first: a wrong card produces wrong code.

Exit check: `scope.json` loads with no problems (the script reports any empty reason).

## Step 1: write the smallest correct code

- Write only what the card allows. If you notice something useful outside the card, write it under "Suggestions (not done)" in the reply and leave the code alone.
- Follow the plugin's own code rules (names from the topic, no comments, one file per page).
- Prefer the plain longer form of a loop over a clever short form, as long as the limits hold.
- Library, framework and CLI calls come from current docs, not memory.

## Step 2: run it

Run the real thing and show the output: a normal input, an edge input (empty, zero, very long, Arabic text) and an invalid input. Run the language's own checks (compile, lint, type check, tests). Code that was not executed is not handed over.

## Step 3: automatic gate

```bash
python3 ../../../plugins/design/ui-ux/skills/code-gate/scripts/code_gate.py check <code folder or files> --scope scope.json
```

It checks syntax (Python, JavaScript, shell, JSON), function and file length, nesting, parameter count, comments and docstrings, generic names, nested tricks, placeholders, unused imports, files and dependencies outside the card, and the line budget.

Exit check: zero BLOCKERS. Fix them by cutting or simplifying, never by raising a limit or widening the card. A warning is fixed, or explained in one line in the review log.

## Step 4: review panel

Read `references/review-panel.md` and run it. Five reviewers who did not write the code, each on its own question: length, syntax, logic, scope, reader. They review alone first, then see each other's findings and debate, then you decide the conflicts and write `review-log.md`.

Exit check: every finding is fixed, withdrawn with a reason, or decided in the log; the reviewers re-run on the fixed code and approve.

## Step 5: review packet

```bash
python3 ../../../plugins/design/ui-ux/skills/code-gate/scripts/code_gate.py packet <code folder or files> --scope scope.json --out review-packet.md
```

The packet lists what was asked, what was left out on purpose, every file with its line count and the reason it exists, every function with its length, every dependency with its reason, and the automatic check result. A person reviewing the work reads this first.

## Step 6: hand over

Reply to Muath in Arabic, in this order: what was built; lines used against the budget; the review verdict (ship or what is still open); "Suggestions (not done)" as a short list he can accept or ignore; where `scope.json`, `review-packet.md` and `review-log.md` are. Code, names and file contents stay in English.

## Fix rounds and escalation

At most three fix rounds. If blockers or reviewer disagreements remain after the third, stop, show Muath the open points with both sides, and let him decide. Never ship with a blocker open.

## No sub-agents available

Do each reviewer as its own separate pass, in this order, and judge each pass only from the code, the scope card and the run output, without looking back at your own reasoning. Say in the reply that the review was done in one session.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
