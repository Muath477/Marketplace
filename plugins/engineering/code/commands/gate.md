---
description: "Run the full code check on files."
argument-hint: "[target-path] [scope.json]"
---

# `/code:gate` — Full Automatic & 5-Reviewer Code Gate

You are executing `/code:gate` for: `$ARGUMENTS`.

## Workflow Steps

1. **Ensure Scope Card & Run Check:**
   - Confirm `scope.json` exists (or create via `code_scope_card_init` first).
   - Execute representative normal, edge (empty/Arabic RTL), and invalid inputs plus tests.
2. **Automatic Gate (`code_gate_run` + `code_b0_audit`):**
   - Run `code_gate.py check <targets> --scope scope.json` and `code_b0_audit`. Fix any BLOCKER before panel review.
3. **5-Reviewer Blind Debate (`code:code-gate-panel`):**
   - Launch all 5 seats (`length`, `syntax`, `logic`, `scope`, `reader`) using `code-gate-reviewer` for blind Round 1 and adversarial Round 2 cross-critique (`code_room_manage`), then write `review-log.md`.
4. **Generate Review Packet & Report:**
   - Run `code_gate.py packet <targets> --scope scope.json --out review-packet.md` and hand over Arabic summary with literal `Verdict: ship` or `Verdict: fix`.
