# GitHub facts the skills rely on

Checked on 2026-11-30. GitHub changes; before relying on one of these for a hard-to-undo step, read the source again.

## Profile

- Pins are set on the profile page ("Customize your pins"): select up to six repositories and gists combined, then "Save pins". A public repository can be pinned if he owns it or contributed to it; commits to a fork do not count as contributions. Source: https://docs.github.com/en/enterprise-server@3.15/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile and https://docs.github.com/en/enterprise-server@3.0/github/setting-up-and-managing-your-github-profile/pinning-items-to-your-profile
- The current pins can be read with the GraphQL `user` query field `pinnedItems`. Source: https://github.community/t/is-there-a-way-to-get-a-users-pins-with-the-github-rest-api/204538
- The profile README is the `README.md` of a public repository named exactly like the username.

## Rulesets

- Rulesets work alongside branch protection rules; all applicable rules are enforced. Several rulesets can apply to one branch, and anyone with read access can view active rulesets. Source: https://docs.github.com/en/enterprise-server@3.17/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- Rulesets are available in public repositories on GitHub Free, and in private repositories on Pro, Team and Enterprise Cloud. Source: https://docs.github.com/en/enterprise-server@3.16/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- A classic branch protection rule can be converted from Settings, Branches, "Convert to ruleset". Source: https://github.blog/changelog/2026-08-11-automatically-migrate-branch-protection-rules-to-repository-rulesets
- The template in `ruleset-main.json` blocks deleting and force-pushing the default branch.

## Actions

- Action versions are looked up on the action's releases page before use. On 2026-11-30 the latest majors were `actions/checkout` v7, `actions/setup-node` v7 and `actions/setup-python` v7. Sources: https://github.com/actions/checkout/releases, https://github.com/actions/setup-node/releases, https://github.com/actions/setup-python/releases
- `@latest` is not a valid reference: the run fails with "unable to find version `latest`".
- Every workflow sets `permissions: contents: read` at the top.

## Commands used

`gh auth status`, `gh api`, `gh repo list|view|edit|archive|rename|fork|sync`, `gh issue list|view|create|edit|close|comment`, `gh label create`, `gh pr view|diff|checks|review|merge`, `gh project create|list|item-add|item-edit|field-list`, `gh release create|view`, `gh run list|view`, `gh ssh-key list|add`. Flags can change between `gh` versions; run `gh <command> --help` when one is refused.


## 2026 Security & gh Automation Baselines

- **Mandatory SHA-Pinning**: Mutable tags (`@v4`, `@main`) are vulnerable to tag-retargeting supply-chain attacks. Pin every `uses:` step to a 40-character commit SHA followed by `# vX.Y.Z`, and verify/enforce SHA-pinning policy in org/repo Actions settings.
- **Least-Privilege Tokens**: Always declare top-level `permissions: { contents: read }` and elevate only on the specific job that needs `contents: write` or `pull-requests: write`.
- **Never mix `pull_request_target` with untrusted PR checkouts**: Checking out an untrusted fork PR under `pull_request_target` exposes repository secrets to remote code execution.
- **OpenSSF Scorecard**: Add an OpenSSF Scorecard check on public repositories to continuously monitor `Pinned-Dependencies` and workflow security posture.
- **Bulk Auditing via `gh api`**: Use `gh api --paginate` across non-archived repositories to audit Actions permissions and rulesets without manual clicking.
