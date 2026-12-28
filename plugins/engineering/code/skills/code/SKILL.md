---
name: code
description: "Start here to write code your way: short, simple, no comments, one file per page. Use for: كود, اكتب كود, برمج, write code."
---

# `code` — Muath's Coding Methodology

Muath describes his programming level as **weak to good**, and other people review what gets written. Every line of code produced or reviewed under this plugin must be **short, plain, beginner-readable, strictly scoped, actually executed, and free of any comments or AI fingerprints**.

## Settings

- Reply language: ${user_config.reply_language} (`ar` Arabic, `en` English, `both` Arabic then English). Code, file names and identifiers stay in English.
- Default code language: ${user_config.code_language}. Use it for new code when neither the task nor the project names a language; `auto` follows the project and falls back to Python.
- Default line budget: ${user_config.default_budget} code lines for `max_code_lines` in a new `scope.json` when he gives no budget.

Apply rules in priority order because polishing broken code is waste:
**Logic -> Language -> Readability -> Writing** (plus **B0 Self-Check** before handover).

---

## Core Rules (Non-Negotiable)

| Rule | Standard | Blocker Threshold |
|---|---|---|
| Function length | ~10 lines (split by step if longer) | Warn over 20 lines, Blocker over 35 lines |
| Code file length (non-blank) | Under 80 lines | Warn over 120 lines, Blocker over 200 lines |
| Style file length | Under 150 lines | Warn over 250 lines |
| Nesting depth | 2 levels (use early returns / guard clauses) | Warn over 3, Blocker over 4 |
| Function parameters | 0 to 3 | Warn over 4, Blocker over 6 |
| Line width | ~80 chars | Warn over 100 chars |
| Whole change | Within `scope.json` `max_code_lines` | Over `max_code_lines` |
| Comments & docstrings | **Zero** (`//`, `/*`, `#`, `"""`, `'''`) | Any comment or docstring |
| Organization | **One file per page / command / route** | `shared/` only if used by 2+ pages |
| Naming | Domain/topic names (`overdueInvoices`, `bookSlot`) | `handleData`, `processItem`, `utils`, `helpers`, `common`, `misc`, `manager` |
| Complex constructs | Plain `if/else`, `for`, named intermediates | Nested comprehensions, nested ternaries, `reduce` chains, metaprogramming |
| Authorship hygiene | Zero AI names, trailers, or instruction files | `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `Co-authored-by` |

Full details and examples:
- Core Logic, Idioms & Readability: `references/code-style.md`
- Weak-to-Good Examples & One-File-Per-Page Layout: `references/code-level.md`
- Current Library Docs via Context7: `references/library-docs.md`
- CodeGraph / Graphify Exploration: `references/code-map.md`
- Git Authorship & Clean Commits: `references/git-authorship.md`

---

## Routing Map (Pick the Right Skill)

| User Intent | Skill / Tool to Run |
|---|---|
| Build a new script, page, endpoint, or feature | `code-gate` + `code-test-first` (after Context7 check via `references/library-docs.md`) |
| Build a feature end to end: tests first, fix until green, blind review, simplify | `code-ship-loop` |
| Simplify, shorten, or rewrite existing code into Muath's style | `code-simplify` |
| Debug a crash, wrong output, or failing test | `code-debug` |
| Review code, diff, or PR on Standards + Spec axes | `code-review` |
| Final check before claiming done or committing | `code-verify` |
| Explore callers/impact in an existing codebase first | `references/code-map.md` (CodeGraph or Graphify) |

---

## Mandatory Handover Order (Arabic)

When replying to Muath after finishing code work, present strictly in this order (keeping actual code, filenames, and identifiers in English):
1. **وش انبنى / تعدّل** (short summary of exact behavior and files touched).
2. **استهلاك الميزانية** (actual lines used vs `max_code_lines` in `scope.json`, plus `code_gate.py` / `code_b0_audit` status).
3. **قرار البوابة والمراجعة** (`ship` or open items, and exact test/run commands + outputs observed in this session).
4. **اقتراحات (غير منفذة)** — helpful ideas outside the Scope Card listed only in prose, never sneaked into code.
5. **مسارات الملفات** (`scope.json`, `review-packet.md`, `review-log.md`, and changed source files).

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool, three or four agents at a time. When a result has a `files` list, write each entry to its path. Inputs are in `${CLAUDE_PLUGIN_ROOT}/workflows/README.md`.

- `code:code-ship-loop` (flagship): scope card, tests first, a fix loop until green (three rounds at most), five blind reviewers whose findings are tested by three refuters each, then a simplify pass that must keep the tests green. Launched by the `code-ship-loop` skill
- `code:code-build`: Build a small feature test-first from a scope card, then have five reviewers check it
- `code:code-debug-flow`: Debate three possible causes of a bug, prove the real one, fix it once and lock a regression test
- `code:code-gate-panel`: Five reviewers read the same code blind, answer each other, and a manager gives one verdict
- `code:code-simplify-flow`: Simplify working code without changing its behavior, with tests before and after

## Tools

`code-tools` server: `code_scope_card_init`, `code_limits_scan`, `code_b0_audit`, `code_gate_run`, `code_room_manage`, and `code_test_tally` (reads pytest, unittest, node --test or jest output and returns passed, broken, green, and `progress` against the previous round). Full names start with `mcp__plugin_code_code-tools__`.

**When the tools are not in the chat** (the phone app and the web do not load them), run any of them from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.
