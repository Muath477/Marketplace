---
name: evidence
description: "Collects proof a stranger can check: counts tests, decision records and content in his repos, reads the live pages, turns demo GIFs into small video loops and writes every number with its source into facts.md. Use for: اجمع الدليل, أرقامي, صور مشاريعي, حول الجيف فيديو, proof, evidence, repo stats."
---

# Evidence

1. Run the `evidence-collector` agent on each repo, or the tools directly:
   - `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/repo_evidence.py <repo>`
   - `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/media_convert.py <out_dir> <gif>=<name> ...`
2. README numbers drift. Count from the repo's data files and, when a live page shows a number, use the live page.
3. Write each fact as one line in facts.md with its source and date. `check_facts` rejects any number on the site that is not there.
4. Record the weakest point of each system as a known limit; reviewers trust a page that names it.
