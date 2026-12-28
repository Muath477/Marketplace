# github

Everything about GitHub in one plugin, under strict authorship rules. Every commit, PR, issue, README and release comes out with no AI attribution, authored only by the configured identity, with short human text. It includes the whole former `git` plugin.

Start with `/github`. It finds what you need and routes to the right skill. Every skill below can also be called by its own name.

## What's new in 1.4.0

- `github-repo-glowup` workflow and skill: give it a list of your repositories and it reads each one, has three reviewers propose changes blind, has three refuters drop anything invented or over GitHub's limits, fixes the rest in a short loop, and returns a change plan per repository. It writes nothing; each change still needs your yes.
- Two tools: `repo_files_check` (README, LICENSE, `.gitignore` and AI credits in a local clone) and `repo_meta_check` (description and topics against GitHub limits), from the new `scripts/repo-face.mjs`.
- Settings (`userConfig`): reply language (`ar`, `en`, `both`) and default visibility for new repositories (`private` by default).
- Two eval cases in `evals/`.

## Skills

| Skill | What it does |
|---|---|
| `github` | Entry: routes the request, holds the shared facts, the change levels and the common sequences |
| `authorship-rules` | The mandatory rules: no AI attribution, his identity only, no code comments, no AI instruction files, short human commit messages |
| `github-account` | Reads the account: commit email and privacy, SSH keys, signing, second factor, token scopes; fixes on his yes |
| `github-profile` | Bio, profile README, and the pin list with reasons; applies bio fields on his yes; pins are set by him on the profile page |
| `readme-writer` | A README written from what the repository really contains |
| `repo-polish` | One repository: description, topics, homepage, license, only the community files it needs |
| `repo-settings` | Default branch, merge methods, main-branch ruleset, secret scanning, Dependabot, Actions permissions, audit of hooks and keys |
| `repo-tidy` | The tidy-up of all repositories: audit, plan, archive, rename, hide; never deletes |
| `github-repo-glowup` | Several repositories at once: facts, blind proposals, refuters, fix loop, and a change plan per repository; writes nothing |
| `repo-init` | A new repository: ignore file, plain README, optional license, first commit, private remote only on his yes |
| `pre-commit-check` | Runs the checker on the identity, the staged changes and the message or PR text |
| `commit` | Reviews the diff, splits unrelated changes, short imperative message, checks, commits |
| `pr` | Title and description from the real commits and diff, created only on his yes |
| `pr-review` | Reviews a pull request, his own or someone else's; posts and merges only on his yes |
| `issue-triage` | Groups open issues, proposes labels and replies, writes new issues |
| `project-board` | Turns a plan into issues and a GitHub Project board |
| `release-manager` | Version number, plain release notes, tag by his identity, GitHub release |
| `workflow-builder` | Small safe Actions workflows from templates, with action versions looked up |
| `fork-and-contribute` | Fork, sync, branch, and a small PR that follows the project's style |
| `ignore-ai-files` | Keeps AI instruction files out of a repository and untracks ones already in it |
| `history-audit` | Finds commits with attribution or the wrong author and repairs unpushed history with a backup branch |
| `install-hooks` | Local `pre-commit` and `commit-msg` hooks so any tool is checked |

## Team workflows

Optional rooms where sub-agents with opposing stances argue and a judge outside the room decides, following `references/team-protocol.md`. They work in `/tmp/github-rooms/`, never inside a repository, and only plan or review. Four members and a judge cost about nine agent runs.

| Room | Team | Feeds |
|---|---|---|
| `commit-room` | diff reader, splitter, message writer, authorship guard, scope skeptic | `commit` |
| `pr-room` | cold reviewer, risk hunter, scope checker, authorship guard, description writer | `pr` |
| `repo-launch-room` | maintainer, newcomer, security checker, authorship guard, README writer | `repo-init` |
| `github-profile-panel` | ten-second visitor, senior developer, privacy guard, voice editor | `github-profile` |
| `tidy-room` | archivist, keeper, visitor view, link guard | `repo-tidy` |
| `release-room` | changelog reader, strict semver, risk hunter, notes writer | `release-manager` |
| `settings-room` | security hawk, solo pragmatist, automation skeptic, recovery planner | `repo-settings` |

`scripts/room.py` tracks a room: `init`, `anonymize`, `check`, `status`, `letter`.

## Scripts

| Script | Does |
|---|---|
| `git_guard.py` | The authorship checker: `identity`, `staged`, `message FILE`, `text FILE`, `log [RANGE]`, `tree`, `ignore [--apply]`. Exits 1 on a blocker |
| `gh_audit.py` | Audits an account's repositories through the REST API (or `--input` from a file) and writes `audit.json` and `audit.md` with flags: empty, no-description, no-topics, no-license, no-readme, stale, name-style |
| `gh_flow.py` | Tracks the tidy stages audit, plan (gate), apply, verify |
| `room.py` | Runs a room |
| `strip_attribution.py` | Removes attribution lines from a text file |
| `repo-face.mjs` | `files` checks README, LICENSE, `.gitignore` and AI credits in a clone; `meta` checks a proposed description and topics |

## Change levels

Reads are free. A reversible change is shown as an exact command and runs on his yes. Visibility, rename, archive, tag and release, force push, merge and anything public on someone else's repository need a yes naming that step. Deleting a repository is never run; the command is given to him.

## Notes

- Some sessions block GraphQL and account-wide API paths. The skills use repository-scoped REST calls; when a call is refused, they give him the command to run on his machine.
- Facts about GitHub that the skills rely on, with their sources, are in `references/github-facts.md`.
- This plugin replaces `git`. Remove the old `git` plugin so the skill names point to a single copy.
- The hooks installed by `install-hooks` are local to one repository. `--no-verify` skips them, and that choice stays his.
- The plugin itself contains AI names inside the pattern lists and the rules, because that is what it searches for.

## Install

```text
/plugin install github --marketplace Muath477/Marketplace
```
