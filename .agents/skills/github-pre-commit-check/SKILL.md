---
name: github-pre-commit-check
description: "Checks identity, staged files and messages before a commit or push. Use for: شيك قبل الكوميت, افحص قبل ما أرفع, فيه ذكر AI؟, pre-commit check, check before commit."
---

# Pre-commit Check

Run this before every commit, push or PR. It is the first step of `$github-commit` and `$github-pr`, and it can be run alone.

## Steps

1. Work from inside the repository. If `git rev-parse --show-toplevel` fails, say so and stop.
2. Check the identity and the staged changes:

```bash
python3 ../../../plugins/engineering/github/scripts/git_guard.py staged
```

3. If a message is ready, write it to a temporary file outside the repository and check it. The same goes for a PR title and description (use `text` for those):

```bash
python3 ../../../plugins/engineering/github/scripts/git_guard.py message /tmp/commit-message.txt
python3 ../../../plugins/engineering/github/scripts/git_guard.py text /tmp/pr-body.txt
```

4. Read the output in this order:
   - **BLOCKER:** fix it, then run the check again. Typical fixes: unstage the AI instruction file (`git restore --staged FILE`) and list it in `.gitignore`; delete the attribution line; ask him for the identity if it is empty or looks like an AI or bot; unset an author override.
   - **`[warn]` about an AI name:** read the line. Real product code that uses an SDK, or a competitor named in a document, stays. A credit, a signature or an authorship mention goes.
   - **`[warn]` about comments:** the rule is no comments in code. Remove the added comment lines unless the line is a tool pragma the project needs.
   - **`[warn]` about style:** shorten the subject, use the imperative, drop the bullet list.
   - **Branch name:** `git branch --show-current`. A name that starts with an AI name is a warning: it appears in the PR and the repository's branch list. Offer the rename described in `$github-pr`.
5. Report in Arabic: PASS or FAIL, what was fixed, and what he must decide. Do not commit from this skill; hand back to `$github-commit`.

## Rules

- Never bypass a failing check with `--no-verify`.
- Never edit the identity to make the check pass; ask him.
- A PASS means the checker found nothing. Still read the full text of the message once.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
