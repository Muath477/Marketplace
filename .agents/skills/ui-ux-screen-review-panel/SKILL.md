---
name: ui-ux-screen-review-panel
description: "A team reviews a built screen from its screenshots. Use for: لجنة مراجعة الشاشة, راجعوا الواجهة بفريق, screen review panel, review this screen with a team."
---

# Screen review panel 🧪

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/design/ui-ux/references/team-protocol.md` first. This feeds `$ui-ux-ui-critique` and `$ui-ux-accessibility-audit`, which keep the scored checks.

## Inputs

- screenshots at 390, 768 and 1440 px, light and dark, from `../../../plugins/design/ui-ux/skills/ui-ux/scripts/capture.mjs`
- the output of `../../../plugins/design/ui-ux/skills/ui-ux/scripts/slop-lint.mjs`

## Roster

| Member | Stance |
|---|---|
| 🆕 `new-user` | Sees the screen for the first time. Reports where they would tap first and what confuses them. |
| ⚡ `power-user` | Uses it daily. Attacks extra taps, missing shortcuts and slow paths. |
| ♿ `accessibility-checker` | Contrast, target size, focus, labels, motion. Cites the criterion. |
| ↔️ `rtl-checker` | Direction, mirrored icons, mixed Arabic and Latin text, number alignment. |
| 🎯 `ux-lead` (judge) | Outside the room. |

## Question

"What stops this screen from being clear, accessible and right in Arabic, in the order to fix it?"

## Criteria

1. The main action is obvious in three seconds.
2. No accessibility blocker.
3. RTL and mixed text are correct.
4. States are designed (empty, error, loading).
5. Matches the theme and the direction.

## Steps

1. Run the protocol with the room folder `rooms/<slug>/screen-review-panel/` in the working folder. In round 1 each member writes findings ranked by severity under `## Position`, evidence with screen and size under `## Reasons`, and what the screenshots cannot show under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a finding of a rival that is a false alarm or has the wrong severity, and one both missed.
3. The judge's `## Decision` is the ordered fix list with screen references, `P0` and `P1` marks as in the checks, and the scores. `## Needs Muath` holds taste calls.
4. Show Muath the decision in Arabic. Give the fixes to the skill that owns each (`layout-and-responsive`, `accessibility-audit`, `ux-writing`) and re-run the checks in `../../../plugins/design/ui-ux/skills/ui-ux/references/checks.md`.

## Rules

- Every finding names the screen, the size and the rule number.
- In Polish mode no fix changes the theme.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
