---
name: github-pr
description: "Opens or updates a pull request with a clean human title and description. Use for: سو PR, افتح بول ريكوست, اكتب وصف الـ PR, open a pull request, create a PR."
---

# Pull Request

## Steps

1. **Identity and branch.** Run `python3 ../../../plugins/engineering/github/scripts/git_guard.py identity`. Confirm the current branch is not the base branch and that the work is committed. Find the base: the repository's default branch unless he names another.
2. **Check the commits.** `python3 ../../../plugins/engineering/github/scripts/git_guard.py log origin/<base>..HEAD`. Any BLOCKER (wrong author, a trailer, a credit) goes to `$github-history-audit` before the PR is opened.
3. **Read the change.** `git log origin/<base>..HEAD --format='%s'` and `git diff origin/<base>...HEAD --stat`, then the diff where the reason is not obvious.
4. **Write the title.** Short and imperative like a commit subject, under 70 characters, no prefix tags unless the repository uses them, no emojis.
5. **Write the description** in plain sentences, not a template of headings the change does not need:
   - what changed, in two or three sentences
   - why, if it is not obvious
   - how he tested it, only what was really run
   - anything the reviewer must know: a migration, a new environment variable, a breaking change
   No AI footer, no session link, no "Generated with" line, no badges, no emojis. No claim that was not verified.
6. **Check the text.** Write the title and description to temporary files outside the repository and run `python3 ../../../plugins/engineering/github/scripts/git_guard.py text /tmp/pr-body.txt` for each. Fix every blocker. Read the full text once more.
   Check the head branch name too. A name that starts with an AI name (`claude/`, `codex/`, `copilot/`, `ai/`) shows up in the PR, so tell him in one line and offer to rename it: `git branch -m <new-name>`, then push the new name only on his yes. The old remote branch stays until he deletes it. If the push of the new name is refused, leave it and tell him.
7. **Show him** the title, the description and the base and head branches, and ask for his yes.
8. **Create it** only on his yes:

```bash
gh pr create --base <base> --title "<title>" --body-file /tmp/pr-body.txt
```

   Push the branch first if it has no upstream, naming the remote and branch in one line before pushing. To update an existing PR use `gh pr edit` with the same two checks. If this session blocks GraphQL (`gh pr create` is refused), create it through the API after the push: `gh api repos/OWNER/NAME/pulls -f title="<title>" -f head="<branch>" -f base="<base>" -F body=@/tmp/pr-body.txt`, adding `-F draft=true` for a draft.
9. **Report** the PR link in one line.

## Rules

- Never create, edit, merge or close a PR without his yes for that exact action.
- Never force-push to update a PR unless he asks for it by name.
- If `gh` is not installed or not signed in, give him the title and the description as copy-paste text and say what is missing.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
