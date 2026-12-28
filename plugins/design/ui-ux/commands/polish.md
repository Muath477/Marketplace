---
description: "Improve an interface without changing its theme."
argument-hint: "[target-dir-or-page]"
---

# `/ui-ux:polish`

Target: `$ARGUMENTS`. The brand, colors, fonts, corners and logo never change.

1. **Lock.** `ui-scanner` writes `DESIGN-LOCK.md`. Note the commit the work starts from.
2. **Before.** Follow `ui-ux:live-check` into `ui-reports/<page>-before/`, then `ui-ux:auditors`.
3. **Plan.** Show three to seven moves, each tied to a real finding. The person picks.
4. **Fix.** `ui-builder` changes one group at a time with tokens that exist, and runs `theme-lock-check.mjs --from <commit>`.
5. **After.** Measure into `ui-reports/<page>-after/` and send back the checkers whose findings were touched. Two rounds at most.
6. **Report.** Pictures and counts before and after, what was left and why, in Arabic.

With the Workflow tool, `/ui-ux:ui-polish` does it in one run.
