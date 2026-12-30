# Build mode (ابنِ)

| # | Stage | Agent | Output |
|---|-------|-------|--------|
| B0 | Direction | `market-scout` three times, then you with `idea-to-direction.md` | `PRODUCT.md`, `DESIGN.md` (the contract), tokens file, screen list and flows; the user picks one of three directions |
| B1 | Wireframes | `ui-builder` | low-fi screens at 390/1440 with real copy and every state; check C2 shows they differ from the category template |
| B2 | Primitives | `ui-builder` | tokens wired into the stack; button, input, select, table, nav, dialog, toast, empty/loading/error blocks, each with its full state matrix |
| B3 | Screens | `ui-builder` per screen group (worktree isolation when parallel) | screens composed only from primitives and tokens; C1 lint has zero P0 per group |
| B4 | Measure | `ui-ux:live-check` | a report folder for each page, plus bare-structure pairs from C2 |
| B5 | Check | the six checkers in `ui-ux:auditors`, then `finding-verifier` | broken promises and real findings |
| B6 | Fix and report | `ui-builder`, then you | fixes, a second measurement, two rounds at most, and a short page showing direction, wireframe and final, with the output of `verdict.py` |

Build target: the project's own stack when a repo exists; otherwise a self-contained HTML prototype (or the session's Design type when it is listed).
Show the user the chosen direction after B0 and the wireframes after B1 before going further.
Once B0 is approved, `DESIGN.md` is the theme lock: the lock rules and the theme-lock check in `theme-lock.md` apply to Build mode too.
