# bayan

Data analysis in Arabic. Profile a CSV, clean a copy with a log, explore by group and period, compare groups honestly, draw clear Arabic charts and write the findings. A second agent reruns every number before it reaches the report.

## Start

`/bayan` then attach the file and say which decision it should help.

## Skills

| Skill | Does |
|---|---|
| `bayan` | entry point |
| `data-intake` | profile and the questions the data can answer |
| `data-clean` | a cleaned copy and a change log |
| `data-explore` | answers by group, month or region |
| `data-compare` | is the gap between two groups real |
| `data-charts` | Arabic charts, one message each |
| `data-story` | findings in simple Arabic |

## Agents

`data-cleaner`, `data-analyst`, `chart-maker`, `stats-skeptic`.

## Workflows

`bayan-analyze` (profile, three angles, recompute, write) and `team-room` (`insight-room`, `chart-room`).

## MCP

`bayan-tools`: `bayan_profile`, `bayan_outliers`, `bayan_group_summary`, `bayan_compare_groups`. Node only, no packages, reads Arabic digits. Without MCP: `node mcp/call_tool.mjs <tool> '<json>'`.

## Works with

`presentation` for a deck, `iq` for a study page, the `xlsx` skill for Excel input.
