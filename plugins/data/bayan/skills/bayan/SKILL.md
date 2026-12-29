---
name: bayan
description: "Start here for data: read a file, clean it, explore it, compare groups, draw charts and write findings in Arabic. Use for: بيانات, حلل الملف, حلل البيانات, اكسل, data analysis, analyze this csv."
---

# Bayan

Entry point for data work in Arabic. Find the question first: what decision will this data help? Then open the right skill.

## Route

| He wants | Open |
|---|---|
| to know what is in a file | `bayan:data-intake` |
| a messy file fixed | `bayan:data-clean` |
| answers by group, month, region | `bayan:data-explore` |
| to know if two groups really differ | `bayan:data-compare` |
| charts | `bayan:data-charts` |
| a report or a summary to share | `bayan:data-story` |
| the whole thing on one file | the `bayan:bayan-analyze` workflow (pass `plugin_dir: ${CLAUDE_PLUGIN_ROOT}`, `data_path`, `workdir: bayan/<slug>`) |

## Files

The original file is never changed. Work in `bayan/<slug>/`: `profile.md`, `clean.csv`, `clean-log.md`, `findings.md`, `charts/`.

## Other plugins

- Excel input: convert to CSV first with the `xlsx` skill, keep the sheet name.
- A deck from the findings: `presentation:presentation`. A study page: `iq:page`.
- A dashboard to keep: the Dashboard artifact type when the session lists it.

## Rules

- Every number in a reply comes from a `bayan-tools` call or code you ran in this session. Without the MCP in the chat: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
- Say what the data cannot answer.
- Reply in Arabic, answer first.
