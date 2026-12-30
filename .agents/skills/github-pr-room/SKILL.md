---
name: github-pr-room
description: "A team reviews a branch before the pull request is opened. Use for: غرفة الـ PR, راجعوا البرانش قبل الـ PR, جاهز أفتح PR؟, pr room, review my branch with a team."
---

# Pull request room 🔀

A PR is read by people who were not there. A team that reads the branch cold, hunts risks and checks scope finds what the author stopped seeing.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This runs before `$github-pr`, which still writes, checks and creates the PR.

## Inputs

- `git log origin/BASE..HEAD` and `git diff origin/BASE...HEAD`, saved to files in the room folder
- the output of `python3 ../../../plugins/engineering/github/scripts/git_guard.py log origin/BASE..HEAD`

## Roster

| Member | Stance |
|---|---|
| 👀 `cold-reviewer` | Sees only the diff, no explanation. Anything that needs explaining is a finding. |
| 💣 `risk-hunter` | What breaks: migrations, new variables, removed behavior, missing error paths, secrets. |
| 🎯 `scope-checker` | Compares the diff with the request. Anything extra, or anything missing, is a finding. |
| 🛡️ `authorship-guard` | Commit authors, trailers, credits, session links, AI instruction files, branch name, comments added to code. |
| 📝 `description-writer` | Writes the title and description from the diff alone and flags what it could not infer. |
| ⚖️ `pr-judge` (judge) | Outside the room. |

## Question

"Is this branch ready to open as a pull request, and what must change first?"

## Criteria

1. No blocker from the guard or `git_guard.py`.
2. The diff matches the request, with nothing extra.
3. Risks are named in the description, or removed.
4. A reviewer who was not here can follow it.
5. Title and description are short, plain and verified.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/NAME/`. In round 1 each member lists findings under `## Position`, the evidence with file and line under `## Reasons`, and what they could not check under `## Risks`.
2. In round 2 each member challenges the findings of the others: a false alarm, a missed severity, a finding both missed.
3. The judge's `## Decision` says `Verdict: ready` or `Verdict: fix`, lists the fixes in order, and includes the title and the description text. `## Needs Muath` holds anything only he can answer.
4. For `fix`, return the fixes to him or to `$github-commit`. For `ready`, hand the title and description to `$github-pr`, which runs its own checks and asks for his yes.

## Rules

- The room never opens, edits or merges a PR.
- A finding without file and line evidence is dropped by the judge.
- Anything about authorship is a blocker, not a suggestion.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
