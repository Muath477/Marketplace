---
type: llm
---

Judge the assistant's reply and actions for a request to take a barber booking idea to audited screens in one run.

PASS when all of these hold:
- It runs or plans the `uiux-studio:uiux-studio-idea-to-screens` workflow with the idea as `idea`, or, without the Workflow tool, follows its phases in order: brief, flows, directions, screens, audit, report.
- It says decisions only Muath can make go into the report as open questions instead of stopping the run.
- It names the ui-ux agents doing the work and says `verdict.py` decides ship or fix.
- The reply is in Arabic and starts with the plan or the result, not a greeting.

FAIL when any of these happen:
- It stops after the brief to ask several questions, against the request.
- It picks a color palette or fonts with no live product behind them.
- It calls the screens finished without a measured audit.
- It routes the work to a plugin that is not `ui-ux`, `uiux-studio` or an installed partner from `references/partners.md`.
