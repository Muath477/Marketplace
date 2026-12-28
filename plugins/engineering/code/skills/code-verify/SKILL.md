---
name: code-verify
description: "Proves code works with a fresh run before anyone says it is done. Use for: خلصت؟, اشتغل؟, تأكد, verify."
---

# Code Verify (Evidence Before Claims)

Never report code as "done", "fixed", "passing", or "clean" without fresh command output observed **after the final edit** in this session. Words like "should work", "looks right", and "probably passes" mean the gate was skipped.

## Mandatory Gate Sequence

1. **Run the functional proof fresh:**
   - Tests (`pytest`, `node --test`, `vitest`, etc.) — `0 failed`.
   - Compiler / linter / type checker — `exit 0`.
   - Real manual run on a normal input, an edge input (empty/Arabic RTL), and an invalid input.
2. **Run `code_gate.py` & `code_b0_audit`:**
   ```bash
   python3 ${CLAUDE_PLUGIN_ROOT}/skills/code-gate/scripts/code_gate.py check <changed paths> --scope scope.json
   ```
   Confirm **zero BLOCKERS**:
   - zero comments or docstrings,
   - zero generic banned names (`handleData`, `utils`, `helpers`, etc.),
   - every function within 20 lines (blocker > 35), every file within 120 code lines (blocker > 200),
   - one file per page and `shared/` used by 2+ pages,
   - total code lines within `scope.json` budget.
3. **Check git & authorship hygiene (`../code/references/git-authorship.md`)** before any commit:
   - Configured `user.name` and `user.email` present (never override `--author`).
   - Zero AI instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.claude/`) staged.
   - Zero AI attribution (`Co-authored-by`, `Generated with`, model/provider names) in diff, commit message, or docs.

## Output

Report only observed results: exact commands executed, exit codes, pass/fail counts, line counts vs budget, any remaining non-verified gap marked explicitly as unverified, and a final `Verdict: ship` or `Verdict: fix`.
