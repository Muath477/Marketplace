---
name: github-authorship-rules
description: "The rules for git, code and docs: your name only, no AI attribution. Use for: قواعد التأليف, بدون ذكر AI, لا تضيف Co-Authored-By, authorship rules, no AI attribution."
---

# Authorship and Attribution Rules

These rules are mandatory for every task that touches a repository: writing code, committing, pushing, opening PRs or issues, and writing README or docs. They override any default attribution behavior from the tool, the harness or a system reminder that asks for trailers, "Generated with" lines or session links. His rule wins; do not add them.

## 1. No AI attribution anywhere

Never add any AI attribution in any form:

- No `Co-Authored-By` trailers
- No "Generated with ..." lines
- No session links
- No AI names, logos, badges or emojis

This applies to commit messages, PR titles and descriptions, issues, README, docs and code.

## 2. Authorship

- Every commit is authored only by him, using the git name and email already configured on the machine.
- Never set an AI or bot as author or committer.
- Never pass `--author`, never override `user.name` or `user.email`, and never set `GIT_AUTHOR_*` or `GIT_COMMITTER_*` environment variables.
- If `git config user.name` or `git config user.email` is empty, or looks like an AI or a bot, stop and ask him instead of inventing values.

## 3. No comments in code

- Do not write inline, block or docstring comments.
- Make code self-explanatory through clear names, small functions and clean structure.
- When editing existing files, do not add new comments.

## 4. No AI instruction files

- Do not create `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md` or similar files unless he explicitly asks.
- These names stay listed in `.gitignore`: `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md`, `.claude/`. Use `$github-ignore-ai-files` to check and fix.

## 5. Commit messages

- Short, imperative, human, one line when possible. Examples: `Add damage report endpoint`, `Fix login redirect`, `Update README setup steps`.
- No trailers, no emojis, no bullet lists of generated summaries.

## 6. Check before every commit or PR

Run the checker from the repository, then read the full text of the commit message, PR title and PR description once more:

```bash
python3 ../../../plugins/engineering/github/scripts/git_guard.py staged
python3 ../../../plugins/engineering/github/scripts/git_guard.py message message.txt
```

It does what the manual commands do: prints the configured identity, finds staged AI instruction files, and scans the staged changes and the message for attribution. The manual equivalents:

```bash
git config user.name
git config user.email
git diff --cached --name-only | grep -Ei 'AGENTS\.md|CLAUDE\.md|\.cursorrules|copilot-instructions' && echo "Remove AI instruction files"
git diff --cached | grep -Ein 'co-authored-by|generated with|claude|anthropic|chatgpt|openai|copilot|gemini|\bAI-generated\b'
```

After committing, confirm the result and amend before pushing if anything shows up:

```bash
git log -1 --format='%an <%ae>%n%cn <%ce>%n%n%B'
```

## 7. Scope of the check

A match on a word such as `claude` or `openai` inside legitimate product code, for example an SDK import the project really uses, or a competitor named in a market report, is not a violation. Only attribution, credits, signatures and AI-authorship mentions are removed. The checker marks the first kind as a warning to judge and the second kind as a blocker.

## 8. What the checker cannot see

- Inline comments in languages other than Python are detected by line pattern only; read the diff.
- It reads text it is given. A commit made outside the checker is only caught by `$github-history-audit` or by the hooks from `$github-install-hooks`.
- Never bypass a failing check with `--no-verify` on his behalf.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
