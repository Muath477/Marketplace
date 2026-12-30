---
name: bayan
description: "Start here for data: read a file, clean it, explore it, compare groups, draw charts and write findings in Arabic. Use for: بيانات, حلل الملف, حلل البيانات, اكسل, data analysis, analyze this csv."
---

# Bayan

Entry point for data work in Arabic. Find the question first: what decision will this data help? Then open the right skill.

## Route

| He wants | Open |
|---|---|
| to know what is in a file | `$bayan-data-intake` |
| a messy file fixed | `$bayan-data-clean` |
| answers by group, month, region | `$bayan-data-explore` |
| to know if two groups really differ | `$bayan-data-compare` |
| charts | `$bayan-data-charts` |
| a report or a summary to share | `$bayan-data-story` |
| the whole thing on one file | the `../../../plugins/data/bayan/workflows/bayan-analyze.js` workflow (pass `plugin_dir: ../../../plugins/data/bayan`, `data_path`, `workdir: bayan/<slug>`) |

## Files

The original file is never changed. Work in `bayan/<slug>/`: `profile.md`, `clean.csv`, `clean-log.md`, `findings.md`, `charts/`.

## Other plugins

- Excel input: convert to CSV first with the `xlsx` skill, keep the sheet name.
- A deck from the findings: `$presentation`. A study page: `$iq-page`.
- A dashboard to keep: the Dashboard artifact type when the session lists it.

## Rules

- Every number in a reply comes from a `bayan-tools` call or code you ran in this session. Without the MCP in the chat: `node ../../../plugins/data/bayan/mcp/call_tool.mjs <tool> '<json>'`.
- Say what the data cannot answer.
- Reply in Arabic, answer first.

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
