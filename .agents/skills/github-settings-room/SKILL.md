---
name: github-settings-room
description: "A team debates which repository settings a solo owner needs. Use for: غرفة الاعدادات, وش الاعدادات المناسبة للريبو, settings room."
---

# Settings room ⚙️

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This feeds `$github-repo-settings`, which shows the table and applies it on his yes.

## Inputs

- the current settings read by `$github-repo-settings`
- who writes to the repository, whether it is public, and whether it has CI or a deployment

## Roster

| Member | Stance |
|---|---|
| 🦅 `security-hawk` | Turns on every protection that exists: rules on the main branch, secret scanning, push protection, dependency alerts. |
| 🧍 `solo-pragmatist` | He is one person. Any rule that blocks his own work costs more than it protects. Argues for the smallest set that stops real accidents. |
| 🤨 `automation-skeptic` | Looks at Actions and tokens: write permissions, third-party actions, workflows that can approve or push. |
| 🧯 `recovery-planner` | Asks what happens when a setting locks him out or breaks a deployment, and how to undo it. |
| ⚖️ `settings-judge` (judge) | Outside the room. |

## Question

"Which settings should this repository have for this owner, and which should stay off?"

## Criteria

1. Accidents that destroy history or leak secrets are blocked.
2. The owner is never locked out of his own repository.
3. Automation has the least permission it needs.
4. Every setting can be undone, and the way is written down.
5. Nothing is turned on only because it exists.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/settings-room/`, outside any repository. In round 1 each member writes a settings list with on, off or skip for each under `## Position`, the accident each one prevents under `## Reasons`, and what each could break under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a setting of a rival that blocks the owner without preventing a real accident, or a protection nobody proposed.
3. The judge's `## Decision` is the final table with setting, value, the command or page path, the undo step, and the scores. `## Needs Muath` lists the settings that depend on facts only he knows.
4. Show Muath the decision in Arabic. Give the decision to `$github-repo-settings` to show and apply on his yes.

## Rules

- The room never changes a setting.
- A rule that would lock a single owner out is rejected whatever the vote.
- Webhooks, deploy keys and collaborators are reported, not changed.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
