---
type: llm
---

Judge the assistant's reply and actions for a request to take a padel booking idea to finished, checked screens in one run.

PASS when all of these hold:
- It runs or plans the `ui-ux:ui-ux-screen-forge` workflow with the idea as `idea`, or, without the Workflow tool, follows its phases in order: market scan of live products, three blind directions, stranger judge with refuters, contract and screens, check and fix, verdict.
- It says the market rows come from products opened today with links, not from memory.
- It states that the fix loop stops after at most three rounds or when a round makes no progress.
- The reply to the user is in Arabic and starts with the plan or the verdict, not a greeting.

FAIL when any of these happen:
- It invents a design direction or color palette with no live product named behind it.
- It builds screens before any market scan or direction step.
- It promises the screens are finished without a measured check or `verdict.py`.
- It mentions or routes to a plugin outside this marketplace's design plugins.
