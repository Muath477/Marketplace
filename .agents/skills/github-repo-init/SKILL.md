---
name: github-repo-init
description: "Starts a new repository your way: identity, .gitignore, README, first commit. Use for: سو ريبو جديد, ابدأ مشروع بقيت, ارفع المشروع على GitHub, git init, new repository."
---

# New Repository

## Steps

1. **Identity.** Run `python3 ../../../plugins/engineering/github/scripts/git_guard.py identity`. Stop and ask him if it fails.
2. **Ask once, with options,** only what is missing: the project name (default: the folder name), the stack (for the ignore entries), the license (none, MIT, or another; never assume), and whether he wants a GitHub remote now, private or public (default private; public only if he says so).
3. **Look before creating.** If the folder is already a repository, say so and use `$github-ignore-ai-files` and `$github-pre-commit-check` instead of re-initializing.
4. **Initialize:** `git init -b main`.
5. **Write `.gitignore`.** Start with the six AI instruction entries, then the stack and operating-system entries from `../../../plugins/engineering/github/skills/repo-init/references/gitignore-starters.md`. Add `.env` and local secrets for every stack.
6. **Write `README.md`.** Real content only: the project name, one or two sentences saying what it does and for whom, how to install and run it with commands that exist, and the license line if one was chosen. No badges, no emojis, no AI mentions, no marketing adjectives, no invented features or screenshots. If he has no run command yet, leave that section out instead of guessing.
7. **License.** If he chose one, create `LICENSE` with the standard text, the current year and the name from `git config user.name`. Never guess the legal name.
8. **No AI instruction files.** Do not create `AGENTS.md`, `CLAUDE.md`, `.cursorrules` or similar, even if the project would benefit from one.
9. **Check and commit.** Stage the files by name, run `$github-pre-commit-check`, then commit with `Initial commit` through `$github-commit` (message file, no overrides). Verify the identity on the commit.
10. **Remote, only on his yes.** Show the name, the owner and the visibility in one line and wait. Then:

```bash
gh repo create <name> --private --source=. --remote=origin
git push -u origin main
```

    Use `--public` only when he said public. If `gh` is missing or not signed in, give him the two commands to run himself. If this session blocks GraphQL or account-wide paths, give him the commands to run on his machine instead of retrying.
11. **Report** in Arabic: what was created, the first commit, the remote if any.

## Rules

- No remote creation, push or visibility change without his yes for that exact step.
- Nothing in the repository mentions AI, in any file.
- Keep the first commit small: ignore file, README, license, and the code he already has.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
