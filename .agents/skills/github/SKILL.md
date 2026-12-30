---
name: github
description: "Start here for GitHub and git: account, profile, repos, commits, PRs, releases. Use for: قيت هب, قيت, جت, git."
---

# github

One plugin for GitHub work and git work, always under his authorship rules. This skill routes the request, holds the shared facts and lists the workflows. Each capability is its own skill, loaded with the Skill tool and followed in full.

## Step 1: pick the skill

| The person wants to... | Skill |
|---|---|
| The rules themselves, or any git, code or docs work that touches a repository | `$github-authorship-rules` |
| Check his GitHub account: email, SSH keys, signing, second factor, token scopes | `$github-github-account` |
| Improve his profile: bio, profile README, pinned repositories | `$github-github-profile` |
| Write or rewrite a README | `$github-readme-writer` |
| Make one repository look finished: description, topics, license, community files | `$github-repo-polish` |
| Set up a repository's settings and protection | `$github-repo-settings` |
| Tidy all his repositories: archive, rename, hide, fill the gaps | `$github-repo-tidy` |
| Start a new repository, with or without a GitHub remote | `$github-repo-init` |
| Check identity, staged changes and the message before committing or pushing | `$github-pre-commit-check` |
| Commit his changes with a short human message | `$github-commit` |
| Open or update a pull request, write its title and description | `$github-pr` |
| Review a pull request, his own or someone else's, or merge it | `$github-pr-review` |
| Triage open issues, write an issue, reply to one | `$github-issue-triage` |
| Turn a plan into a project board | `$github-project-board` |
| Tag a version and publish a release with notes | `$github-release-manager` |
| Add GitHub Actions: tests, lint, the authorship check | `$github-workflow-builder` |
| Contribute to someone else's repository | `$github-fork-and-contribute` |
| Keep AI instruction files out of a repository, or untrack ones already in it | `$github-ignore-ai-files` |
| Check existing commits for AI attribution or the wrong author, and repair them | `$github-history-audit` |
| Enforce the rules automatically in a repository with local hooks | `$github-install-hooks` |

If a request spans several (for example "commit and open a PR"), run them in the order he would. If nothing fits, ask one short question with options.

## Team workflows

Rooms are optional. Each is a team of sub-agents with opposing stances and a judge outside the room, following `../../../plugins/engineering/github/references/team-protocol.md`. They work in `/tmp/github-rooms/` outside any repository and only plan or review; the change itself still goes through its own skill and his yes. A room costs about nine agent runs for four members and a judge; tell him the number first and open one room at a time.

| Room | Team | Feeds |
|---|---|---|
| `$github-commit-room` | diff reader, splitter, message writer, authorship guard, scope skeptic | `$github-commit` |
| `$github-pr-room` | cold reviewer, risk hunter, scope checker, authorship guard, description writer | `$github-pr` |
| `$github-repo-launch-room` | maintainer, newcomer, security checker, authorship guard, README writer | `$github-repo-init` |
| `$github-github-profile-panel` | ten-second visitor, senior developer, privacy guard, voice editor | `$github-github-profile` |
| `$github-tidy-room` | archivist, keeper, visitor view, link guard | `$github-repo-tidy` |
| `$github-release-room` | changelog reader, strict semver, risk hunter, notes writer | `$github-release-manager` |
| `$github-settings-room` | security hawk, solo pragmatist, automation skeptic, recovery planner | `$github-repo-settings` |

## Common sequences

| Goal | Order |
|---|---|
| A new project from nothing | `repo-init`, `repo-launch-room`, `repo-polish`, `repo-settings`, `workflow-builder`, then the first `release-manager` |
| Make the whole account presentable | `github-account`, `repo-tidy` (with `tidy-room`), `repo-polish` on each kept repository, `github-profile` (with `github-profile-panel`) |
| Ship a change | `commit`, `pre-commit-check`, `pr-room`, `pr`, `pr-review`, merge on his yes |
| Everything ("كل شي") | the account sequence above, one repository at a time, each step with its own yes |

## Shared facts

- The cross-platform Node checker is `node ../../../plugins/engineering/github/scripts/git-guard.mjs <command>` (works immediately on Windows/macOS/Linux); Python equivalent is `../../../plugins/engineering/github/scripts/git_guard.py`. Run it from inside the repository. Its commands: `identity`, `staged`, `message FILE`, `text FILE`, `log [RANGE]`, `tree`, `ignore [--apply]`. It exits 1 when a BLOCKER is found and prints `[warn]` lines for things to read and judge.
- The audit is `../../../plugins/engineering/github/scripts/gh_audit.py` and the tracked tidy flow is `../../../plugins/engineering/github/scripts/gh_flow.py`. Working files go to `/tmp/github-work/`, never into a repository.
- A BLOCKER is attribution that must go: a Co-Authored-By trailer, a "Generated with" credit, an AI session link, a robot emoji, an AI sign-off, an AI badge or credit, an AI instruction file staged or tracked, an AI or bot identity, an environment or config override of the author, an emoji in a commit message.
- A `[warn]` is a judgment call: an AI name inside real product code (an SDK the project uses) is not a violation, a long or past-tense commit subject, a bullet list in a message, comment lines added to code.
- The identity comes from `git config user.name` and `git config user.email`. If either is empty, or it looks like an AI or a bot, stop and ask him. Never invent or override it. The sandbox where Claude runs can carry its own global identity: always run `identity` first.
- Check `gh auth status` before any GitHub call. If it is not signed in, give him the commands to run on his machine. Never ask for a token in chat and never print one. The sandbox token can be invalid; say so instead of retrying.
- Some sessions block GraphQL (`gh pr create`, `gh issue list`, `gh repo list`, projects) and account-wide REST paths such as `user/repos`. The skills use repository-scoped REST calls (`gh api repos/OWNER/NAME/...`). When a call is refused as not available, say so once and give him the exact command to run on his machine, or ask him for its output as a file; never retry another way around it.
- Facts about GitHub that the skills rely on, with their sources, are in `../../../plugins/engineering/github/references/github-facts.md`.

- For an independent pre-commit, PR, or history authorship check, start the `../../../plugins/engineering/github/agents/git-auditor.md` agent with the Agent tool.

## Change levels

| Level | Examples | Rule |
|---|---|---|
| Read | list repositories, read settings, read issues | free |
| Reversible change | description, topics, labels, a comment, a setting that can be switched back | show the exact command or diff, run on his yes |
| Hard to undo or public | visibility, rename, archive, transfer, tag and release, force push, history rewrite, a PR or comment on someone else's repository, merge | his yes naming that exact step and repository, after saying what can break |
| Never | deleting a repository | give him the command and stop; he runs it himself |

Output language to him: Arabic with technical terms in English. Commit messages, PR text, issues and code are in English unless he says otherwise.

## Done means

- The identity was checked and is his.
- The checker returned PASS for what is about to leave the machine.
- Nothing contains AI attribution in any form: commits, PRs, issues, comments, READMEs, workflows, release notes.
- Every push, remote change, public comment and release had his yes for that exact step.
- Every change was read back from GitHub and shown to him.


## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool and the agents in this plugin, three or four at a time. When a result has a `files` list, write each entry to its path. Inputs for each one are in `../../../plugins/engineering/github/workflows/README.md`.

- **Team Room** (`../../../plugins/engineering/github/workflows/team-room.js`): automated blind Round 1, anti-sycophancy Round 2, adaptive Devil's Advocate Round 3, and neutral Judge verdict.
- **PR Check** (`../../../plugins/engineering/github/workflows/pr-check-flow.js`): three readers from different sides, every finding challenged, one verdict. Needs `change`.
- **Domain Pipeline** (`../../../plugins/engineering/github/workflows/repo-audit.js`): Parallel read-only audit of git authorship (`git-auditor`), Actions SHA-pinning/permissions, and repository polish.

## Tools

`git_identity_check`, `git_staged_check`, `git_message_check`, `git_text_check`, `git_history_check`. Each takes `project_folder`, the repository to look at.

**When the tools are not in the chat** (the phone app and the web do not load them), run any of them from the shell: `node ../../../plugins/engineering/github/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
