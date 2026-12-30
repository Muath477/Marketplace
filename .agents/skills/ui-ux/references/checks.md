# Checks and the verdict

Run them in this order before calling any interface done. The script gives the verdict, not a person and not the agent that built the page.

## C1. Code signs

`node ../../../../plugins/design/ui-ux/skills/ui-ux/scripts/slop-lint.mjs <source> --out ui-reports/<page>`

Exit code 1 while any P0 remains. A line that says `reads as a template` means many different signs came together: go back to the layout, not the colors. A hit inside a tokens file that defines the brand is expected.

## C2. Bare structure

`strip.mjs` saves the page with color and type removed. Compare it with the usual template of the field: headline and three cards for a landing page, side menu, four numbers and a chart for a dashboard. When they match, the direction only reached the surface.

It needs the `playwright` package. Copy `../../../../plugins/design/ui-ux/skills/ui-ux/scripts/strip.mjs` into a scratch folder outside the repository, run `npm i playwright` there once, then `node strip.mjs <url> shots/<page>`.

## C3. The contract

`contract-checker` gets the design file, the market notes and the reports. It never gets the builder's reasons. A promise that does not show on the page is a P1.

## C4. First look

`first-look-judge` sees the screenshots only. When it says the page reads as a template, fix its three signs and look again.

## C5. Real browser

`live_check.py`, `keyboard_check.py`, `stress_check.py` and `motion_check.py`. The commands are in `ui-ux:live-check`.

What they do not see: a page behind a sign-in, a state that needs real data, smoothness, a real screen reader, and contrast over a picture. The checkers cover part of that, and the rest is said out loud.

## C6. The verdict

`python3 ../../../../plugins/design/ui-ux/live/verdict.py ui-reports/<page> --source <source>`

| Line | Passes when |
|---|---|
| code signs, real browser, keyboard and pointer, hard text, motion | the report exists, is newer than the last edit, has no P0 and no open P1 |
| auditors | `auditors.json` exists with no open finding that the verifier called real |

A P1 stays open until it is fixed or written in `kept.json` with a reason. A P0 cannot be kept.

With an existing theme, `theme-lock-check.mjs` must also pass: `--from <commit>` compares with the commit before the work started. `NOT CHECKED` is not a pass.
