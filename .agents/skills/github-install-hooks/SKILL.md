---
name: github-install-hooks
description: "Installs local git hooks that enforce the authorship rules on every commit. Use for: ركّب الهوكس, امنع أي كوميت فيه AI, فعّل الفحص تلقائي, install git hooks, enforce authorship automatically."
---

# Install Hooks

Hooks live in `.git/hooks` of one repository. They are local: they are not pushed and not shared, and they are a safety net on top of `$github-commit`, not a replacement for it.

## Steps

1. **Check the repository** with `git rev-parse --show-toplevel`. Find the hooks folder with `git rev-parse --git-dir` (it can differ in worktrees).
2. **Look for existing hooks.** If `pre-commit` or `commit-msg` already exists and is not a `.sample`, show it to him and ask whether to replace it, keep it and add the call to it, or stop. Never overwrite one silently.
3. **Install,** after his yes. Copy the guard under a stable name so the hooks do not depend on the plugin folder:

```bash
GIT_DIR=$(git rev-parse --git-dir)
cp ../../../plugins/engineering/github/skills/install-hooks/hooks/pre-commit "$GIT_DIR/hooks/pre-commit"
cp ../../../plugins/engineering/github/skills/install-hooks/hooks/commit-msg "$GIT_DIR/hooks/commit-msg"
cp ../../../plugins/engineering/github/scripts/git_guard.py "$GIT_DIR/hooks/ai_guard.py"
chmod +x "$GIT_DIR/hooks/pre-commit" "$GIT_DIR/hooks/commit-msg"
```

4. **Pin the identity (optional).** Ask him to confirm the name and email this repository must use, then write them to `$GIT_DIR/ai_guard.json` as `{"name": "...", "email": "..."}`. The checker then blocks any commit whose configured name or email differs, and `log` compares past commits to the pinned email. Never guess the values.
5. **Test.** Stage a harmless file and run `git commit` with a clean message to see it pass, then try a message with a `Co-Authored-By:` line to see the commit-msg hook reject it. Remove the test commit if one was made (`git reset --soft HEAD~1`) and tell him.
6. **Tell him how it behaves:**
   - Blockers stop the commit. Warnings print and do not stop it.
   - `git commit --no-verify` skips both hooks. That is his choice to make; never use it on his behalf.
   - Hooks cover commits made on this machine in this repository. A clone or another machine needs the same install.
7. **To remove,** delete the three files (`pre-commit`, `commit-msg`, `ai_guard.py`) and `ai_guard.json` from the hooks folder, after his yes.

## Claude Code's own attribution settings

Claude Code adds a `Co-Authored-By` trailer to commits, a "Generated with" line to pull requests, and a `Claude-Session` link to commits made in cloud sessions. These settings turn them off in `~/.claude/settings.json` (the older `includeCoAuthoredBy` key is deprecated):

```json
{
  "attribution": {
    "commit": "",
    "pr": "",
    "sessionUrl": false
  }
}
```

Offer this to him once, show the exact change, and edit the file only on his yes. Settings are not a guarantee: users have reported commits that still carried a trailer, so the hooks above stay the check that actually blocks it. Checked on 2026-11-25 against the Claude Code settings reference and user reports.

## Rules

- Install only in the repository he is working in, never globally through `core.hooksPath`, unless he asks.
- Update the copy of `ai_guard.py` by repeating step 3 when the plugin updates.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
