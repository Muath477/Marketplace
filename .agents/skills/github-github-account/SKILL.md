---
name: github-github-account
description: "Checks which GitHub account and git identity are active. Use for: شيك حسابي في قيت هب, ايميل الكوميتات, ليش كوميتاتي ما تطلع في البروفايل, check my GitHub account, commit email privacy."
---

# GitHub account

The account sits under every repository: the identity on his commits, how he signs in and what the token can do. Read all of it first and change nothing without his yes for that exact step.

## Steps

1. Run `gh auth status`. If `gh` is missing or not signed in, tell him to run `gh auth login` himself in a terminal. Never ask for a token in chat and never print one. The sandbox where Claude runs may carry its own invalid token; say so and give him the commands to run on his machine.
2. Read the account: `gh api user --jq '{login,id,name,email,blog,company,location,bio,two_factor_authentication,public_repos}'`.
3. Read the commit identity: run `python3 ../../../plugins/engineering/github/scripts/git_guard.py identity` inside a repository, then `gh api user/emails --jq '.[]|{email,primary,verified,visibility}'`. The email on his commits must be a verified address of this account or the private address `ID+LOGIN@users.noreply.github.com` (the ID is the `id` from step 2). Any other email means the commits do not link to his profile and do not count as his contributions.
4. Read how he signs in: `two_factor_authentication` from step 2 and `gh ssh-key list`. A missing second factor is the first item in the report.
5. Read the token scopes from `gh auth status` and flag scopes the work does not need.
6. Show a short report in Arabic, ordered by risk: what is fine, what is missing.
7. Offer each fix on its own, with the exact command or the page path, and run it only after his yes.

## Fixes

| Problem | Fix |
|---|---|
| Email exposed or not linked | Settings, Emails: tick "Keep my email addresses private" and "Block command line pushes that expose my email". Then, on his yes, `git config --global user.email "ID+LOGIN@users.noreply.github.com"` and run `identity` again |
| No SSH key | He runs `ssh-keygen -t ed25519` himself, then `gh ssh-key add ~/.ssh/id_ed25519.pub --title "<machine name>"`. Public key only; never read or send a private key |
| Commits not verified | On his yes: `git config --global gpg.format ssh`, `git config --global user.signingkey <path of the public key>`, `git config --global commit.gpgsign true`, and `gh ssh-key add <public key> --type signing` |
| No second factor | Settings, Password and authentication: add a passkey or an authenticator app, and save the recovery codes himself |
| Token has extra scopes | He runs `gh auth refresh` with the scopes he wants; a token that was ever pasted anywhere is revoked and recreated |

## Rules

- Local git settings change only on his yes, and only his name and email ever go into them.
- Nothing about the account's settings pages is changed by Claude; the pages are his.
- No token, key or recovery code is read aloud, saved to a file or put in a message.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
