---
name: portfolio-studio-evidence
description: "Collects proof a stranger can check: counts tests, decision records and content in his repos, reads the live pages, turns demo GIFs into small video loops and writes every number with its source into facts.md. Use for: اجمع الدليل, أرقامي, صور مشاريعي, حول الجيف فيديو, proof, evidence, repo stats."
---

# Evidence

1. Run the `evidence-collector` agent on each repo, or the tools directly:
   - `python3 ../../../plugins/design/portfolio-studio/scripts/repo_evidence.py <repo>`
   - `python3 ../../../plugins/design/portfolio-studio/scripts/media_convert.py <out_dir> <gif>=<name> ...`
2. README numbers drift. Count from the repo's data files and, when a live page shows a number, use the live page.
3. Write each fact as one line in facts.md with its source and date. `check_facts` rejects any number on the site that is not there.
4. Record the weakest point of each system as a known limit; reviewers trust a page that names it.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
