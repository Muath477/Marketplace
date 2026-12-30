---
name: github-release-manager
description: "Prepares a release: version number, notes and tag. Use for: سو ريليز, اصدار جديد, وش الفرق بين النسخة, make a release, bump the version."
---

# Release manager

## Steps

1. Identity first: `python3 ../../../plugins/engineering/github/scripts/git_guard.py identity`. Stop if it is not his.
2. Read the state: current branch is the default branch and clean (`git status --short`), last tag (`git describe --tags --abbrev=0`, none means first release), and the changes since it (`git log LAST_TAG..HEAD --format=%s`, or all commits for a first release).
3. Choose the version with the rules of semantic versioning: a breaking change raises the first number, a new feature raises the second, a fix raises the third. Before 1.0 the second number carries breaking changes. Show the choice and the reason in one line.
4. Write the notes in plain words for a user, not a commit list: Added, Changed, Fixed, and a line on anything the user must do to upgrade. Save them to `release-notes.md` outside the repository, and run `python3 ../../../plugins/engineering/github/scripts/git_guard.py text release-notes.md`.
5. Show the version and the notes in Arabic and wait for his yes.
6. On his yes: `git tag -a vX.Y.Z -m "vX.Y.Z"`, then verify the tagger is him with `git cat-file -p vX.Y.Z`.
7. On a separate yes: `git push origin vX.Y.Z`, then `gh release create vX.Y.Z --title "vX.Y.Z" --notes-file release-notes.md --verify-tag`, or through the API: `gh api -X POST repos/OWNER/NAME/releases -f tag_name=vX.Y.Z -f name=vX.Y.Z -F body=@release-notes.md`.
8. Read the release back with `gh release view vX.Y.Z` and give him the link.

## Rules

- No tag, push or release without his yes for that exact step.
- Files are attached to a release only when he asks.
- A version number is never reused; a mistake gets a new patch version, not a moved tag.
- For a hard go or no-go use `$github-release-room`.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
