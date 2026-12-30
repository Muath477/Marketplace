---
name: ui-ux-auditors
description: "Six specialist checkers audit a page, then a verifier tries to prove them wrong. Use for: المدققين, دقق الواجهة, راجعوا الصفحة, مدقق العربي, audit this page, run the checkers."
---

# Auditors

Each checker has one job and did not build the page. A seventh one tries to prove their findings wrong, so only real problems reach the fix list.

| Word | Checker | Looks at |
|---|---|---|
| `look` | `first-look-judge` | screenshots only, as a stranger with five seconds |
| `access` | `access-checker` | keyboard, names, order, zoom, contrast |
| `arabic` | `arabic-checker` | direction, letters, mixed text, wording |
| `states` | `states-checker` | loading, empty, failed, long, pressed twice |
| `motion` | `motion-checker` | the job of each movement, reduced motion |
| `contract` | `contract-checker` | the page against its design file |

One word runs one checker: `/ui-ux:auditors arabic`. No word runs all six.

## Steps

1. **Measure.** Run `$ui-ux-live-check` for the page. The checkers work from its folder. Without a page that opens, say that this is a reading of the code only.
2. **Check.** Say how many agent runs this takes: one for each checker, one verifier for each checker that found something. Run them together. Each gets the report folder, the source folder and the surface. The first-look judge gets the pictures and nothing else.
3. **Verify.** Give each list of `P0` and `P1` findings to `finding-verifier`. Keep `real` only. `not proven` is listed apart.
4. **Join.** Same problem once, worst first. Save it as `ui-reports/<page>/auditors.json`:

   `{"check": "auditors", "findings": [{"rule": "", "level": "P1", "where": "file:line", "detail": "", "checker": "", "sizes": []}]}`

5. **Verdict.** `python3 ../../../plugins/design/ui-ux/live/verdict.py ui-reports/<page> --source <source>`
6. **Show.** The verdict, the open problems in order with the change for each, what was dropped by the verifier in one line, and what nobody checked. Then ask which ones to fix. This skill changes nothing.

After fixes, measure again and send back only the checkers whose findings were touched. Two rounds, then show the person what is left.

With the Workflow tool, `/ui-ux:ui-full-audit` does all of this. Without agents, do the checks yourself one at a time and say that nobody independent looked.

A taste question goes to the person. It is never a finding.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
