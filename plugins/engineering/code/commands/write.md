---
description: "Write a feature or page in your code style."
argument-hint: "[task-description-or-target-dir]"
---

# `/code:write` — Build Code in Muath's Style

You are executing `/code:write` for: `$ARGUMENTS`.

## Workflow Steps

1. **Scope Card Gate (Step 0):**
   - Call `code_scope_card_init` (or `code_gate.py scope-template`) defining `task`, `allowed_files` (with reasons), `allowed_dependencies` (`{}` by default), `max_code_lines`, and `not_doing`.
   - Show the Scope Card to Muath in Arabic (5 lines max). Wait for confirmation if multiple files are touched.
2. **Current Library Docs (Part C):**
   - If using external frameworks/APIs, look up current signatures via `context7` MCP (`resolve-library-id` -> `query-docs`) before coding.
3. **Red -> Green Implementation (`code-writer`):**
   - Run `code-test-first` writing 3-5 concrete examples, one failing behavioral test first, then minimal weak-to-good code (max 20 lines/fn, max 120 lines/file, 1 file per page, domain names, zero comments, zero AI attribution).
4. **Automatic Gate & 5-Reviewer Panel (`code-gate-reviewer` + `code-verifier`):**
   - Run `code_gate_run` (`check` + `packet`) and `code_b0_audit`, then run the 5-reviewer blind+debate panel (`code:code-gate-panel` or `code_room_manage`) until zero BLOCKERS and `approved: true`.
5. **Arabic Handover:**
   - Summarize: what was built, lines used vs budget, verdict + fresh test output, Suggestions (not done), and paths to `scope.json`, `review-packet.md`, and `review-log.md`.
