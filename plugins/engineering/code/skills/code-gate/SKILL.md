---
name: code-gate
description: "Final check before code is handed over: length, syntax, logic, scope, readability. Use for: راجع الكود, الكود طويل, قصّر الكود, code gate, scope card."
---

# Code Gate

Muath describes his programming level as weak to good, and other people read the code after him. So the code must be short, plain, correct, and contain only what he asked for. Nothing unknown, nothing extra, nothing a reviewer has to wonder about.

This skill is a gate. Code is not handed over until every step below passes in order. Never skip ahead or raise a numeric limit to force a check green.

## The Five Promises

1. **Only what was asked.** Every file, function, option, dependency, and line traces to a sentence of the request. Anything extra goes under "Suggestions (not done)" in the reply, never in code.
2. **Short.** Numbers, not feelings: see `references/code-limits.md`. Over the limit means split by step or cut.
3. **Plain.** A developer at weak-to-good level reads each function once top-to-bottom and explains it. No nested comprehensions, no stacked abstractions.
4. **Correct.** Actually executed on a normal, an edge, and an invalid input, plus the language's compiler, linter, type checker, or test suite.
5. **Checked by someone who did not write it.** Independent 5-reviewer blind pass, Round 2 cross-debate, and a verifiable `review-packet.md`.

## Step 0: Scope Card (Before Any Code)

Create it via MCP `code_scope_card_init` or CLI:

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/code-gate/scripts/code_gate.py scope-template --out scope.json
```

Fill every field:
- `task`: 1-2 sentences in Muath's exact words.
- `allowed_files`: `{ "path/to/file.py": "explicit reason required by the task" }`.
- `allowed_dependencies`: `{}` by default (stdlib and already-installed packages only), unless a new dependency explicitly earns its place.
- `max_code_lines`: conservative budget (script: 80, single page: 120, small feature: 250). Any larger budget needs an explicit reason.
- `not_doing`: helpful extras people might add unasked (extra flags, config files, caching, logging systems, admin pages, unrequested READMEs).

Show Muath the Scope Card in Arabic in 5 lines or fewer. Wait for confirmation if multiple files are touched; for a single-file fix, state the card in one line and proceed.
Exit check: `scope.json` loads with zero empty reasons.

## Step 1: Write the Smallest Correct Code

- Fetch current APIs via Context7 (`../code/references/library-docs.md`) before using unfamiliar libraries or frameworks.
- Write strictly what `scope.json` allows: one file per page, domain names, zero comments, zero docstrings, plain loops over clever chains.
- Write helpful unrequested ideas in "Suggestions (not done)" later — never add them to code.

## Step 2: Execute on Real Inputs

Run the program/page/tests on:
- a normal input,
- an edge input (empty, zero, very long, Arabic RTL text, null/missing),
- an invalid input.
Run parser, compiler, linter, type checker, and test suite. Untested code cannot pass the gate.

## Step 3: Automatic Gate (`code_gate.py` + `code_b0_audit`)

Run MCP `code_gate_run` (`subcommand: "check"`, `paths`, `scope_path`) and `code_b0_audit`, or run CLI:

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/code-gate/scripts/code_gate.py check <code folder or files> --scope scope.json
```

This checks syntax (Python, JS, shell, JSON), function/file line counts, nesting depth, parameter count, comments/docstrings, generic names, nested tricks, placeholders, unused imports, unapproved files/dependencies, and line budget.

Exit check: **zero BLOCKERS**. Fix blockers by cutting or simplifying, never by loosening `code-limits.md` or inflating `scope.json`.

## Step 4: Five-Reviewer Debate Panel

Follow `references/review-panel.md` (or launch `code:code-gate-panel`):
- Five independent reviewers: `length`, `syntax`, `logic`, `scope`, `reader`.
- Use `code_room_manage` (or `scripts/room.py`) for Round 1 blind review and Round 2 adversarial debate.
- Resolve remaining conflicts and write `review-log.md`. Re-run Step 2 and Step 3 after fixes until all 5 approve with zero open `must` findings.

## Step 5: Review Packet

Run MCP `code_gate_run` (`subcommand: "packet"`) or CLI:

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/code-gate/scripts/code_gate.py packet <code folder or files> --scope scope.json --out review-packet.md
```

## Step 6: Arabic Handover

Reply to Muath in Arabic strictly in order: what was built; lines used vs budget; review verdict (`ship` or open items) with observed run outputs; Suggestions (not done); paths to `scope.json`, `review-packet.md`, and `review-log.md`. Keep code and identifiers in English. At most 3 fix rounds before escalating open disagreements to Muath.
