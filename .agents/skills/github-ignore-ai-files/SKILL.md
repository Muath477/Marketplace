---
name: github-ignore-ai-files
description: "Keeps AI instruction files such as CLAUDE.md out of the repository. Use for: خل ملفات الـ AI برا الريبو, ضيفها في gitignore, فيه CLAUDE.md في الريبو, ignore AI files, untrack CLAUDE.md."
---

# Ignore AI Instruction Files

## Steps

1. **Check.** From inside the repository:

```bash
python3 ../../../plugins/engineering/github/scripts/git_guard.py ignore
```

   It lists every entry missing from `.gitignore` and every AI instruction file that is already tracked.
2. **Add the missing entries** (this edits `.gitignore` only, and it is safe to do without asking since it only adds lines):

```bash
python3 ../../../plugins/engineering/github/scripts/git_guard.py ignore --apply
```

3. **Untrack files that are already in the repository,** keeping his local copy. Name each file to him first, then on his yes:

```bash
git rm --cached AGENTS.md
```

   Use `git rm --cached -r .claude/` for a folder. Never delete the working copy.
4. **Commit** the ignore change and the untracking through `$github-commit`, with a message such as `Ignore AI instruction files`.
5. **Tell him about the past.** An untracked file stays in older commits. If it was already pushed, offer `$github-history-audit`; do not rewrite history on your own.
6. **Run the check again** and report PASS in Arabic.

## Rules

- Never create these files to "help" a tool. The rule is that they do not exist in his repositories unless he asks.
- If he asks you to create one, create it, keep it ignored, and tell him it will not be committed.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
