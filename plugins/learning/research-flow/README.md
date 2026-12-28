# Research flow

Research across websites, GitHub and public social posts with a gated workflow. Every claim keeps its source, the date it was read and a confidence level, and an independent verifier checks a sample before the report is written. Arabic first.

## What's new in 0.4.0

- `research-flow-claim-court` skill and workflow: three angle plans drafted blind and merged, one sweep per angle, then a court of three verifiers votes on every claim and only what most of them could not break is kept. Conflicting sources get a ruling, and the report is checked and fixed for up to three rounds. It writes `report.md` and the `sources.md` ledger.
- New tool `research_source_mix`: counts tiers and sites in the ledger and warns when it leans on one site or weak sources.
- Three settings: report language (`ar`, `en`, `both`), depth (`quick`, `standard`, `deep`) and the oldest source age in days.
- Two eval cases under `evals/`.

## Skills

| Skill | What it does |
|---|---|
| `research-flow` | Entry point: picks the path, holds the workflow, standing rules and source tiers |
| `research-brief` | Stage 1: scope card with question, decision, depth, channels and what stays out |
| `source-plan` | Stage 2: angles, channels, queries, stopping rule and the source ledger |
| `web-sweep` | Stage 3: web search per angle, full-page reading, notes on disk |
| `github-sweep` | Stage 3: repo and code discovery, judging by activity, license and risk, read-only |
| `social-sweep` | Stage 3: public posts on social platforms as low-weight evidence |
| `evidence-check` | Stage 4: claim-by-claim check, conflicts, confidence, independent verifier |
| `research-report` | Stage 5: cited report with gaps and sources |
| `angle-room` | A team debates which angles to cover before the search |
| `conflict-room` | A team settles sources that disagree |
| `research-flow-claim-court` | Every claim voted on by three verifiers, conflicts ruled, report checked in rounds |

## Agents

`angle-researcher` searches one angle. `claim-verifier` opens each cited page and never sees the notes.

## Workflows

In Claude Code: `/research-flow:research-run your question` searches every angle at once and checks each claim. `/research-flow:team-room angle-room` runs a room. `/research-flow:research-flow-claim-court your question` puts every claim before three verifiers. Details in `workflows/README.md`.

Working files go to `research/<slug>/` in the working folder.

## Typical flow

```
research-brief -> source-plan -> web-sweep / github-sweep / social-sweep -> evidence-check -> research-report
```

## Credits

The workflow adapts ideas from bytedance/deer-flow (`github-deep-research`, MIT), samber/cc-skills (`deep-research`, MIT) and the deep-research skill by 199-biotechnologies, rewritten in new words. No code or scripts from them are included.

## Install

```text
/plugin install research-flow --marketplace Muath477/Marketplace
```
