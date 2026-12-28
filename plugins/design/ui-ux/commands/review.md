---
description: "Audit an interface in full."
argument-hint: "[target-dir-or-url]"
---

# `/ui-ux:review`

Target: `$ARGUMENTS`. This changes nothing in the project.

1. Follow the `ui-ux:auditors` skill from start to end: measure, six checkers, verifier, join, verdict.
2. With the Workflow tool, run `/ui-ux:ui-full-audit` with `plugin_dir` set to `${CLAUDE_PLUGIN_ROOT}`, then write its files and run `verdict.py`.
3. Show in Arabic: the verdict, the real problems worst first with the change for each, what must stay, and what nobody checked.
4. Offer `ui-ux:screen-review-panel` only when the person has to choose between two good answers.
