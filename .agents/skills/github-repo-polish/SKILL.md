---
name: github-repo-polish
description: "Gives one repository a clean public face: description, topics, README, license. Use for: جهز الريبو للعرض, ضيف وصف وتوبكس, الريبو ناقصه شي, polish this repo, add topics and description."
---

# Repository polish

One repository, one pass, in this order. Read the current state first, show a table of what is missing and what is proposed, and change nothing until he says yes.

## Read

- `gh api repos/OWNER/NAME --jq '{description,homepage,topics,license:.license.spdx_id,private,fork,default_branch,has_issues,has_wiki}'`
- the file list of the default branch, for README, `LICENSE`, `.gitignore` and the community files below

## Order

1. Description: one line, plain, what it does. GitHub allows up to 350 characters; use far fewer.
2. Topics: five to ten lowercase words with hyphens that a person would search: the language, the framework, the problem. No made-up words.
3. Homepage: only a real, working address.
4. README: hand over to `$github-readme-writer` when it is missing or empty of real content.
5. License: ask which one; never assume. Create the standard text with the year and the name from `git config user.name`. A private repository can skip it.
6. `.gitignore` and AI instruction files: `$github-ignore-ai-files`.
7. Community files, only when outsiders will use the repository: `CONTRIBUTING.md`, `SECURITY.md` (how to report a problem), and a code of conduct. A personal project nobody contributes to gets none of them.
8. Templates: issue and pull request templates only when other people open issues or PRs. Keep them to a few lines.
9. Labels: keep the defaults; add one only when he will really use it. Never create a label set for show.
10. Social preview image: he uploads it in Settings, General; say so when the repository has none and is public.

## Apply

On his yes, one command per change:

```bash
gh api -X PATCH repos/OWNER/NAME -f description="..." -f homepage="https://..."
gh api -X PUT repos/OWNER/NAME/topics -f 'names[]=topic-one' -f 'names[]=topic-two'
```

The topics call replaces the whole list, so include the existing topics in it.

Files go through `$github-commit` and `$github-pre-commit-check`. Verify by reading the repository again and show the before and after in Arabic.

## Rules

- Nothing is invented: no fake homepage, no topic the project is not about.
- No AI mention in any file or field.
- One repository at a time; for all of them use `$github-repo-tidy` first.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
