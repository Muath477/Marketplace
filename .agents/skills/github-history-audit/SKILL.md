---
name: github-history-audit
description: "Finds AI credits and wrong authors in old commits. Use for: راجع الكوميتات القديمة, فيه Co-Authored-By في الهستوري, صلّح المؤلف, audit commit history, fix commit authors."
---

# History Audit

## Steps

1. **Identity.** `python3 ../../../plugins/engineering/github/scripts/git_guard.py identity`. Repairs use the configured identity, so it must be his.
2. **Scan.** Unpushed commits by default, or a range he names, or the whole branch:

```bash
python3 ../../../plugins/engineering/github/scripts/git_guard.py log
python3 ../../../plugins/engineering/github/scripts/git_guard.py log HEAD
python3 ../../../plugins/engineering/github/scripts/git_guard.py tree
```

   `log` reports every commit whose author or committer is an AI or bot, or differs from the configured email, and every message with attribution. `tree` reports attribution and AI instruction files in the files that are tracked now.
3. **Report in Arabic** as a short list: hash, what is wrong, pushed or not (`git branch -r --contains <hash>`). Do not change anything yet.
4. **Decide the repair path with him:**
   - **Nothing pushed.** Repair is safe. Ask for his yes.
   - **Already pushed.** Rewriting means a force push that changes the history other people may have. Do it only if he names the branch, accepts the force push, and no one else works on it. Otherwise leave the history and make sure every new commit is clean.
5. **Back up first.** `git branch backup/before-clean`. Tell him he can delete it later.
6. **Repair, on his yes.** Take `BASE` as the commit just before the first bad one.

   Remove attribution lines from messages in the range:

```bash
FILTER_BRANCH_SQUELCH_WARNING=1 git filter-branch -f --msg-filter 'python ../../../plugins/engineering/github/scripts/strip_attribution.py' BASE..HEAD
```

   Reset author and committer to the configured identity on every commit in the range, without setting any environment variable or `--author`:

```bash
git rebase BASE --exec 'git commit --amend --no-edit --reset-author'
```

   For only the last commit, `git commit --amend -F message.txt` and `git commit --amend --no-edit --reset-author` are enough. The author date of rewritten commits becomes the time of the repair; tell him.
7. **Verify.** Run `git_guard.py log` on the same range and read `git log --format='%an <%ae> | %cn | %s'`. Expect PASS.
8. **Push only if he asked,** with `git push --force-with-lease origin <branch>`, naming the branch in one line first. Never force-push the default branch unless he says so in those words.
9. **If something goes wrong,** `git reset --hard backup/before-clean` restores the old state.

## Rules

- Never rewrite or force-push without his yes for that exact branch.
- Never use `--author`, `GIT_AUTHOR_*` or `GIT_COMMITTER_*` to fix authorship; `--reset-author` uses the configured identity.
- Commits that mention an AI name inside real product code are not violations; leave them.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
