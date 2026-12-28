---
name: github-repo-glowup
description: "Audits several of your repositories at once and returns a checked change plan per repository: description, topics, README, license and authorship hygiene. Writes nothing until you approve. Use for: لمّع ريبوهاتي, خل ريبوهاتي احترافية, راجع كل ريبوهاتي وجهز خطة, جهز حسابي للتوظيف, glow up my repos, audit my repositories and plan fixes."
---

# Repository glow-up

A read-only pipeline over the repositories he names. Each one is read, three reviewers propose changes blind from different angles, three refuters drop anything that is invented or breaks GitHub limits, a fix loop repairs what is left, and he gets one change plan per repository. Nothing is written to GitHub or to any repository in this skill.

## Inputs

| Field | Needed | Meaning |
|---|---|---|
| `repos` | yes | A list of `OWNER/NAME`, for example `["Muath477/darb", "Muath477/ToyRag"]` |
| `local_paths` | no | `{ "OWNER/NAME": "/path/to/clone" }` when a clone exists; the authorship check is stronger on a clone |
| `owner_name` | no | The only allowed commit author; by default the name in `git config user.name` |

If he says "all my repositories", list them first with `github:repo-tidy` (read part only) and ask which ones; at most eight per run.

## Run it

Check `gh auth status` first. With the Workflow tool in the session (Claude Code), run the workflow `github:github-repo-glowup` with the inputs above as its arguments.

Without the Workflow tool (claude.ai or the phone app), follow the same phases with the Agent tool, three or four agents at a time:

1. **Read repos**: per repository, one agent collects description, topics, homepage, license, files and README headings (with `repo_files_check` on a clone), and the `git-auditor` agent checks the last 30 commits for AI credits and wrong authors. Read only.
2. **Blind proposals**: three agents per repository, each alone: the ten-second visitor (description, topics, homepage), the senior developer (README), the hygiene guard (credits, authors, `.gitignore`, license). Every proposal quotes its evidence from the facts.
3. **Refute proposals**: three `pr-reader` agents vote on every proposal; keep only what two of three keep. Drop anything the facts do not show.
4. **Fix loop**: check each kept proposal with `repo_meta_check` (350-character description, 20 lowercase topics, no AI credit). Fix or drop what fails, at most three rounds, stop when a round fixes nothing.
5. **Change plan**: per repository, a table of current, proposed, evidence and the exact command or skill.

## After the plan

Show the plan in Arabic, one repository at a time, and stop. Each change needs his yes naming that repository. Then apply it through its own skill: `github:repo-polish` for description, topics and homepage, `github:readme-writer` for the README, `github:ignore-ai-files` for `.gitignore`, `github:history-audit` for commit credits and authors. A license is never picked for him; ask which one. Files go through `github:commit` under his own identity, with no AI attribution anywhere.
