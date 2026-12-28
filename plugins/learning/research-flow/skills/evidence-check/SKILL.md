---
name: evidence-check
description: "Tests every claim in a text against its source. Use for: تحقق من المعلومات, راجع المصادر, هل هذا صحيح, verify this claim, fact-check."
---

# Evidence check

Stage 4. Input: the notes and `sources.md`, or any text he gives. Output: `research/<slug>/evidence.md` with a verdict.

Start with `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/ledger_check.py <sources.md> --report <report>`; it finds missing links and old dates in a second. Then `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/source_mix.py <sources.md>` shows whether the ledger leans on one site or on weak tiers.

## Steps

1. **List the claims.** Extract each factual claim (figure, date, name, feature, comparison). One line each with its ledger row. A claim with no row is marked `unsupported`.
2. **Check the critical ones twice.** A critical claim is one the decision depends on. It needs a tier 1 source or two independent sources (rules in `research-flow/references/source-tiers.md`). Otherwise confidence is Low.
3. **Re-read the source.** For every critical claim, open the cited page again and confirm it says what the notes say, with the same figure and date. Fix or drop what it does not support.
4. **Flag conflicts.** Where sources disagree, list both, the tiers, the dates, and which one you trust and why. Never pick one silently.
5. **Send a sample to the verifier.** Start a fresh sub-agent that has not seen the notes. Give it only ten claims (all of them when fewer) with their cited URLs and ask it to answer per claim: supported, partly, not supported, or page unreachable, with one line of reason. Take its answers as findings, not as orders.
6. **Fix and record.** Correct the notes, update the ledger, and write the verdict.

## Verdict

- **Ship:** no unsupported critical claim, no unresolved conflict, verifier found no unsupported claim in its sample.
- **Fix:** list each failing claim and what it needs; return to the sweep for that angle.
- **Report with gaps:** only when he agrees; each gap is named in the report.

## Rules

- The verifier never sees the notes, only claims and links.
- A claim whose only source is a snippet, a tier 4 post or a copy of another source stays Low.
- Do not edit a claim to make it pass; change it only to match the source.
- Add nothing the brief did not ask for.
