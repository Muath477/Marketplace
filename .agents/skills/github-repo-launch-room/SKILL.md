---
name: github-repo-launch-room
description: "A team checks a repository before its first public push. Use for: غرفة الريبو, جهز الريبو قبل الرفع, جاهز أرفعه على قيت هب؟, repo launch room, review my repo before pushing."
---

# Repository launch room 🚀

The first push is the one people read. A team that inspects the folder as a stranger would catches the secret, the missing instructions and the file that should never be there.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This runs before `$github-repo-init` finishes its remote step.

## Inputs

- the folder listing and the README, `.gitignore` and any workflow files
- the output of `python3 ../../../plugins/engineering/github/scripts/git_guard.py tree` and `ignore`

## Roster

| Member | Stance |
|---|---|
| 🛠️ `maintainer` | What must be tracked, what must be ignored, and whether the layout is easy to review. |
| 🧑‍💻 `newcomer` | Reads only the README. Can they install and use it? Every gap is a finding. |
| 🔐 `security-checker` | Secrets, tokens, `.env`, private paths, personal data, anything unsafe in a public or private repository. |
| 🛡️ `authorship-guard` | AI instruction files, attribution text, the author on existing commits, missing ignore entries. |
| 📖 `readme-writer` | Writes the README from the files that exist and refuses to invent commands or features. |
| ⚖️ `launch-judge` (judge) | Outside the room. |

## Question

"Is this folder ready to become a repository, and what must change before the first push?"

## Criteria

1. Nothing secret or personal would be pushed.
2. The ignore file covers the AI instruction files and the stack's build output.
3. The README lets a newcomer use the project with commands that exist.
4. No attribution anywhere.
5. Nothing is in the repository that was not asked for.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/NAME/`. In round 1 each member lists findings under `## Position`, evidence under `## Reasons`, and what they could not check under `## Risks`.
2. In round 2 each member challenges the findings of the others.
3. The judge's `## Decision` says `Verdict: ready` or `Verdict: fix`, lists the fixes and gives the README text. `## Needs Muath` holds the licence, the visibility and the repository name.
4. Apply the fixes with `$github-ignore-ai-files` and `$github-repo-init`. The remote step still needs his explicit yes.

## Rules

- The room never creates a remote and never pushes.
- A secret found is reported to him first; it is never copied into the room files.
- Do not add a licence, badge, template or extra file because a member suggested it; ask him.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
