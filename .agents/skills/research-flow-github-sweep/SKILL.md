---
name: research-flow-github-sweep
description: "Finds and judges GitHub repositories for a topic. Use for: ابحث في القيت, دور على ريبو, وش أفضل مكتبة, github search, find repos for."
---

# GitHub sweep

Stage 3, GitHub channel. Output: `research/<slug>/notes/github.md` and ledger rows.

## Steps

1. **Find.** Use `gh search repos "<keywords>" --sort stars --limit 15` and `gh search code "<keywords>" --limit 20`. If `gh` is missing or not signed in, do not retry; search the web for `github <keywords>` instead and say which route was used. Try at least two keyword variants.
2. **Shortlist.** Keep five or fewer. Collapse forks and copies of the same project into one.
3. **Judge each one** from the repo itself (tier 1):
   - last commit and last release dates, open issue count and how recent maintainer replies are
   - license, and whether it allows his use
   - README quality and whether the stated features exist in the code
   - security file or advisories, and known vulnerabilities for the version that would be used
   - contributors: one person or a team
4. **Read, never run.** To read files, use `gh api` or the web view. If a clone is needed, clone into a fresh empty scratch folder, read the files, and run nothing from it, including install scripts and tests.
5. **Compare** the shortlist in one table: what it does, last activity, license, stars as context only, risks, fit for the question.
6. Write rows to the ledger with the repo path or URL, the commit date read and the stars on that date.

## Rules

- Stars are context and a tiebreaker, never proof of quality or safety.
- A repo's own README is a claim about the repo; the code, releases and issues are the evidence.
- Never paste a token, never read `.env` files or credentials in a repo, and never recommend piping a download into a shell.
- Add nothing the angle did not ask for.

## On Codex and Gemini CLI

This skill comes from the `research-flow` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/research-flow/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/research-flow/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
