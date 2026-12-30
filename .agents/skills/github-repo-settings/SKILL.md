---
name: github-repo-settings
description: "Sets safe repository settings: branches, merging, protection. Use for: اعدادات الريبو, حمي الـ main, فعّل secret scanning, protect main branch, repo settings."
---

# Repository settings

Settings are read before they are changed, and every change is shown as a table: setting, now, proposed, why. A single owner needs different rules than a team, so ask once who writes to this repository.

## Read

- `gh api repos/OWNER/NAME --jq '{default_branch,delete_branch_on_merge,allow_squash_merge,allow_merge_commit,allow_rebase_merge,has_issues,has_wiki,has_projects,visibility,archived,security_and_analysis}'`
- `gh api repos/OWNER/NAME/rulesets` and `gh api repos/OWNER/NAME/branches/BRANCH/protection` (a 404 means none)
- `gh api repos/OWNER/NAME/actions/permissions/workflow`
- audit only, never change: `gh api repos/OWNER/NAME/hooks`, `gh api repos/OWNER/NAME/keys`, `gh api repos/OWNER/NAME/collaborators --jq '.[].login'`

## Proposals

| Area | Proposal | Command |
|---|---|---|
| Default branch | `main` | `gh api -X PATCH repos/OWNER/NAME -f default_branch=main` |
| Merging | one method, usually squash, and delete merged branches | `gh api -X PATCH repos/OWNER/NAME -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false -F delete_branch_on_merge=true` |
| Unused features | issues, wiki, projects off when nobody uses them | `gh api -X PATCH repos/OWNER/NAME -F has_wiki=false -F has_projects=false` |
| Main branch | a ruleset that blocks deleting and force-pushing `main`; add required status checks when CI exists; add required reviews only when other people write to the repository | `gh api repos/OWNER/NAME/rulesets -X POST --input ../../../plugins/engineering/github/references/ruleset-main.json` |
| Secrets | secret scanning and push protection on | see below |
| Dependencies | Dependabot alerts on | `gh api -X PUT repos/OWNER/NAME/vulnerability-alerts` |
| Actions | default token read-only, workflows cannot approve PRs | `gh api -X PUT repos/OWNER/NAME/actions/permissions/workflow -f default_workflow_permissions=read -F can_approve_pull_request_reviews=false` |

Secret scanning and push protection:

```bash
echo '{"security_and_analysis":{"secret_scanning":{"status":"enabled"},"secret_scanning_push_protection":{"status":"enabled"}}}' | gh api -X PATCH repos/OWNER/NAME --input -
```

Prefer rulesets to classic branch protection for a new rule. If a classic rule already exists, leave it and tell him GitHub can convert it from Settings, Branches. Some features depend on the plan or on the repository being public; when the API answers 403 or 404 for that reason, report it and skip it.

## Apply

1. Show the table and wait for his yes on the whole table or on the rows he names.
2. Run one command per row and read the result of each.
3. Read the settings again and show the final table in Arabic.

## Rules

- Never change visibility, rename, transfer, archive or delete here: those belong to `$github-repo-tidy` and need his named yes.
- A protection that would lock a single owner out of his own repository (required reviews with no second reviewer) is not proposed.
- Webhooks, deploy keys and collaborators are reported and never changed.
- For a debate on a hard choice use `$github-settings-room`.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
