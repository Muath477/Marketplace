---
name: github-workflow-builder
description: "Writes small, safe GitHub Actions workflows. Use for: سو workflow, اختبارات تلقائية, CI للمشروع, GitHub Actions, add a CI workflow."
---

# Workflow builder

## Steps

1. Read the project: language, package manager, the real test and lint commands from the project files. A workflow runs only commands that already work locally.
2. Start from a template in `../../../plugins/engineering/github/references/workflows/`: `ci-node.yml`, `ci-python.yml` or `authorship.yml`. Change only the versions and commands the project needs.
3. Look up the current major version of every action you use on its releases page before writing the `uses:` line. Never use `@latest` or `@main`; `actions/checkout@latest` fails to resolve.
4. Show the file in Arabic with one line on what it does and when it runs, and wait for his yes.
5. Write it to `.github/workflows/NAME.yml`, check it parses (`python3 -c "import yaml,sys; yaml.safe_load(open(sys.argv[1]))" FILE` when PyYAML is available), and commit through `$github-commit`.
6. After the push, read the first run: `gh run list --limit 3` and `gh run view RUN_ID --log-failed`. A failing run is fixed in the workflow or reported, never ignored.

## Rules

- `permissions: contents: read` at the top of every workflow; widen a single job only when it needs to write, and say why.
- Triggers are narrow: `push` to the default branch and `pull_request`. No `pull_request_target` that checks out code from a fork.
- `timeout-minutes` on every job.
- Secrets are referenced as `${{ secrets.NAME }}` and never echoed. Name the secret he must add in Settings, Secrets; never ask him to paste a value in chat.
- Third-party actions only when needed, from known publishers, at a version tag.
- No comments in the YAML and no AI mention anywhere in it.
- Repository-level Actions permissions are set by `$github-repo-settings`.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
