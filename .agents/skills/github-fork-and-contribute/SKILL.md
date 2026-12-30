---
name: github-fork-and-contribute
description: "Contributes to someone else's repository through a fork. Use for: ابغى اساهم في مشروع, سو fork, افتح PR لمشروع ثاني, contribute to open source, fork this repo."
---

# Fork and contribute

## Steps

1. Read the rules first: `CONTRIBUTING.md`, the code of conduct, the issue templates, and open issues labeled `good first issue` or `help wanted`. Look for an existing issue on the same problem before writing code.
2. Fork and clone on his yes: `gh repo fork OWNER/NAME --clone`. It sets `origin` to his fork and `upstream` to the original.
3. Keep the fork current: `gh repo sync LOGIN/NAME` for the fork, then `git pull --ff-only` locally.
4. Branch from the default branch with a short topic name: `git switch -c fix-short-topic`.
5. Make the smallest change that fixes the problem, in the project's own style (formatting, tests, commit convention from `CONTRIBUTING.md`). Commit through `$github-commit`; the project's rules for the message format apply, his authorship rules still apply.
6. Run the project's tests. Report what ran.
7. Prepare the PR text through `$github-pr`: what changed, why, how it was tested, the issue it closes. Open it only on his yes, because it is public speech to someone else.

## Rules

- A project's required sign-off line (DCO) is his own `Signed-off-by` with his own name and email, added with `git commit -s`; nothing else is added to a message.
- No AI mention in the branch name, the commits, the PR or the comments.
- One topic per PR; a second idea gets its own branch.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
