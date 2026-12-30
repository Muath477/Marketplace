---
name: bayan
description: "Start here for data: read a file, clean it, explore it, compare groups, draw charts and write findings in Arabic. Use for: بيانات, حلل الملف, حلل البيانات, اكسل, data analysis, analyze this csv."
---

> Paths that start with `../../../plugins/data/bayan` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Bayan

Entry point for data work in Arabic. Find the question first: what decision will this data help? Then open the right skill.

## Route

| He wants | Open |
|---|---|
| to know what is in a file | `../../../plugins/data/bayan/skills/data-intake/SKILL.md` |
| a messy file fixed | `../../../plugins/data/bayan/skills/data-clean/SKILL.md` |
| answers by group, month, region | `../../../plugins/data/bayan/skills/data-explore/SKILL.md` |
| to know if two groups really differ | `../../../plugins/data/bayan/skills/data-compare/SKILL.md` |
| charts | `../../../plugins/data/bayan/skills/data-charts/SKILL.md` |
| a report or a summary to share | `../../../plugins/data/bayan/skills/data-story/SKILL.md` |
| the whole thing on one file | the `../../../plugins/data/bayan/workflows/bayan-analyze.js` workflow (pass `plugin_dir: ../../../plugins/data/bayan`, `data_path`, `workdir: bayan/<slug>`) |

## Files

The original file is never changed. Work in `bayan/<slug>/`: `profile.md`, `clean.csv`, `clean-log.md`, `findings.md`, `charts/`.

## Other plugins

- Excel input: convert to CSV first with the `xlsx` skill, keep the sheet name.
- A deck from the findings: `$presentation`. A study page: `../../../plugins/learning/iq/skills/page/SKILL.md`.
- A dashboard to keep: the Dashboard artifact type when the session lists it.

## Rules

- Every number in a reply comes from a `bayan-tools` call or code you ran in this session. Without the MCP in the chat: `node ../../../plugins/data/bayan/mcp/call_tool.mjs <tool> '<json>'`.
- Say what the data cannot answer.
- Reply in Arabic, answer first.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `data-charts`: `../../../plugins/data/bayan/skills/data-charts/SKILL.md`
- `data-clean`: `../../../plugins/data/bayan/skills/data-clean/SKILL.md`
- `data-compare`: `../../../plugins/data/bayan/skills/data-compare/SKILL.md`
- `data-explore`: `../../../plugins/data/bayan/skills/data-explore/SKILL.md`
- `data-intake`: `../../../plugins/data/bayan/skills/data-intake/SKILL.md`
- `data-story`: `../../../plugins/data/bayan/skills/data-story/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `bayan` plugin. Where it says to run an agent, read `../../../plugins/data/bayan/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/data/bayan/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
