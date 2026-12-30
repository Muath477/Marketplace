---
name: github-release-room
description: "A team decides go or no-go for a release. Use for: غرفة الريليز, جاهز أنزل نسخة؟, release room, is this ready to release."
---

# Release room 🏷️

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This feeds `$github-release-manager`, which tags, pushes and publishes only on his yes.

## Inputs

- `git log LAST_TAG..HEAD` and the diff summary since the last tag
- the test and check results
- the current version and the last release notes

## Roster

| Member | Stance |
|---|---|
| 📖 `changelog-reader` | Groups the changes by what a user would notice. Reports changes that no commit message explains. |
| 🔢 `semver-strict` | Argues for the smallest honest bump. Any change that can break an existing user forces the first number. |
| ⚠️ `risk-hunter` | Looks for what can break users or leak: migrations, removed options, changed defaults, secrets, failing checks, unfinished work on the default branch. |
| 📝 `notes-writer` | Writes the release notes for a user in plain words and lists what the user must do to upgrade. |
| 🏁 `release-judge` (judge) | Outside the room. |

## Question

"Is this ready to release, with which version number, and what do the notes say?"

## Criteria

1. The checks pass and nothing unfinished is included.
2. The version number matches the biggest change.
3. Anything that can break a user is in the notes with the fix.
4. The notes are plain and contain nothing that did not happen.
5. The tag will be created by his identity.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/release-room/`, outside any repository. In round 1 each member writes ready or not ready under `## Position`, the evidence from the commits and the diff under `## Reasons`, and what could still go wrong under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a change that a rival classed as small and is breaking, or a note that claims more than the diff shows.
3. The judge's `## Decision` is `Verdict: ready` or `Verdict: not ready`, the version number, the final notes, the blocking items if any, and the scores. `## Needs Muath` lists the decisions only he can make.
4. Show Muath the decision in Arabic. Give the decision to `$github-release-manager`; the tag, the push and the publication each need his yes.

## Rules

- The room never tags, pushes or publishes.
- A failing check or an unfinished item makes the verdict not ready, whatever the vote.
- A version number already used is never proposed.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
