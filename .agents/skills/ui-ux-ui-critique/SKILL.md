---
name: ui-ux-ui-critique
description: "Scores the design of a page or flow and lists the fixes. Use for: قيّم التصميم, نقد الواجهة, وش رأيك في الواجهة, critique, design review."
---

# UI critique

A review a senior product designer would give: honest, scored, tied to evidence, and short on fixes so the important ones get done. Method adapted from the critique and audit commands in pbakaus/impeccable (Apache 2.0) and the rules of the `ui-ux` skill in this plugin.

## 0. Look before judging

- Get the real render: open the page, or run `capture.mjs` from the `ui-ux` skill (390, 768, 1440 px, light and dark, each language). Never critique from code alone.
- Know the surface: who uses it, the one primary task, and its mode (Persuade, Operate, Read, Experience) from `ui-ux/references/rules.md` R5. Ask in one line if it is not clear.
- In a product with a theme, the theme is not a finding. Critique how it is used.

## 1. First look (five seconds)

Look at the first viewport of the 390 px and 1440 px shots as a stranger. Write three lines: what this is, what I am meant to do, and whether an AI obviously made it. If it reads as AI-made, name the three strongest tells with their `rules.md` numbers.

## 2. Heuristics, scored

Score each from 0 (broken) to 4 (excellent), with one line of evidence from a screenshot:

| # | Heuristic | Look for |
|---|---|---|
| 1 | Visibility of system status | loading, saving, progress, what just happened |
| 2 | Match with the real world | the user's words, Arabic first where the audience is Arabic, real data shapes |
| 3 | User control and freedom | back, cancel, undo, escape from every flow |
| 4 | Consistency and standards | same word and same pattern for the same thing |
| 5 | Error prevention | constraints, confirmations only where loss is real |
| 6 | Recognition over recall | visible options, remembered choices |
| 7 | Flexibility and efficiency | shortcuts and defaults for repeat users |
| 8 | Aesthetic and minimalist design | one primary action per view, no filler, clear hierarchy in grayscale |
| 9 | Help users recover from errors | the problem and the way out, next to the field |
| 10 | Help and documentation | help where the question arises |

Total out of 40. Below 24 means a structural problem, not a polish problem.

## 3. Walk the main task as three people

Do the primary task step by step as each persona and log where they hesitate or fail:
- **First-timer:** has never seen the product, on a phone, in Arabic.
- **Repeat user:** wants it done in the fewest steps.
- **Struggling user:** large text (200 % zoom), keyboard only, slow network.

Each problem: the step, what happened, which heuristic it breaks.

## 4. Report

```
Score: 27/40, first look: reads as a template (R2 layout, R1.5 eyebrows, R2 generic CTA)

Top three fixes
1. [P0] Booking button sits below three equal cards on 390 px -> make it the one primary action above the fold (H8, R3.1) - shot: light-390_booking.png
2. ...

Everything else
| Severity | Where | Problem | Evidence | Fix |
```

- P0: blocks the main task or is an obvious AI tell; P1: noticeable friction; P2: polish.
- Every finding names a screenshot, selector or code line. No finding without evidence; no taste-only findings.
- Fixes use the product's existing tokens and components. Hand implementation to `ui-ux` (Polish mode) and re-run this critique after.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
