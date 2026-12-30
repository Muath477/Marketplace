---
name: github-commit-room
description: "A team plans how a messy change becomes clean commits. Use for: غرفة الكوميت, كيف أقسم التغييرات, تغييرات كثيرة وأبي كوميتات مرتبة, commit room, split my commits with a team."
---

# Commit room 🧩

One agent splitting a large diff tends to follow the file order. A team that argues over where the boundaries are produces commits a reviewer can read one by one.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This feeds `$github-commit`, which still stages, checks and commits.

## Inputs

- `git status --short` and the full diff, saved to files in the room folder
- the repository's recent `git log --format=%s -20`, to match its message style

## Roster

| Member | Stance |
|---|---|
| 🔍 `diff-reader` | Group by what the change does: every hunk belongs to one purpose, even across files. |
| ✂️ `splitter` | Smallest commits that each build and make sense alone. Prefers more commits over mixed ones. |
| ✍️ `message-writer` | Writes the subject first. A change that cannot get a short imperative subject is mixed and must be split again. |
| 🛡️ `authorship-guard` | Looks for what must not be committed: `.env`, keys, build output, AI instruction files, attribution text, added code comments. |
| 🧐 `scope-skeptic` | Finds hunks that nobody asked for and proposes leaving them out. |
| ⚖️ `commit-judge` (judge) | Outside the room. |

## Question

"Which commits should these changes become, in which order, with which files and messages?"

## Criteria

1. One purpose per commit.
2. Each commit leaves the project working.
3. Subjects are imperative, about 50 characters, no final period.
4. Nothing from the guard's list is staged.
5. Nothing outside the request is included.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/NAME/`, never inside the repository. In round 1 each member writes their plan under `## Position`, the reasons for each boundary under `## Reasons`, and what could break if the order is wrong under `## Risks`.
2. In round 2 each member attacks the strongest rival plan, usually at the boundaries: a hunk in the wrong commit, a commit that does not stand alone.
3. The judge's `## Decision` is the commit plan: for each commit, the file list (and the hunks when a file is split with `git add -p`) and the message. `## Needs Muath` lists the hunks left out and why.
4. Show him the plan in Arabic. On his yes, run `$github-commit` once per planned commit.

## Rules

- The room reads and plans. It never stages, commits or pushes.
- A file from the guard's list is never put in a commit, even if every member forgot it.
- If the diff is small and has one purpose, do not open a room: use `$github-commit`.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
