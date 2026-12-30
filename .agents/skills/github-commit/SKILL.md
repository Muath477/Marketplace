---
name: github-commit
description: "Commits changes with a short human message under your own name. Use for: سو كوميت, اكتب رسالة الكوميت, commit my changes, commit this."
---

# Commit

## Steps

1. **Identity first.** Run `python3 ../../../plugins/engineering/github/scripts/git_guard.py identity`. If it fails, stop and ask him. In a sandbox the global identity may not be his.
2. **Read the change.** `git status --short`, then `git diff` and `git diff --cached`. Understand what changed and why before writing anything.
3. **Split by purpose.** If the diff mixes unrelated work (a fix and a refactor, two features), propose separate commits and stage each with its own file list. One commit does one thing.
4. **Stage by name.** `git add path/to/file`. Never `git add -A` or `git add .` without reading the status first. Never stage `.env`, keys, tokens, build output or an AI instruction file; if one is present, tell him and leave it out.
5. **Write the message.** Imperative mood, capital first letter, no final period, about 50 characters and at most 72: `Add damage report endpoint`, `Fix login redirect`, `Update README setup steps`, `Remove unused cache helper`. One line unless the reason is not obvious from the change; then one blank line and one or two plain sentences saying why, not what. No trailers, no emojis, no bullet lists, no AI names.
6. **Check.** Write the message to a temporary file outside the repository and run `$github-pre-commit-check` (`staged` and `message`). Fix every blocker. Read every warning.
7. **Commit** with the message file, nothing else:

```bash
git commit -F /tmp/commit-message.txt
```

   Never pass `--author`, `--no-verify` or any identity override, and never set `GIT_AUTHOR_*` or `GIT_COMMITTER_*`.
8. **Verify.**

```bash
git log -1 --format='%an <%ae>%n%cn <%ce>%n%n%B'
python3 ../../../plugins/engineering/github/scripts/git_guard.py log -1
```

   If anything wrong appears, amend before it is pushed: `git commit --amend -F /tmp/commit-message.txt`.
9. **Push only when he asks.** Name the branch and the remote in one line before pushing. Never force-push from this skill.

## Output

The commit hash and subject, the identity that appears on it, and one line on what is left uncommitted. In Arabic with the technical terms in English.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
