---
name: riyada
description: "Start here for a startup or a small business: test an idea, size the market, check the numbers, prepare the launch and the pitch. Use for: ريادة, فكرة مشروع, ستارت اب, مشروع صغير, startup, business idea."
---

> Paths that start with `../../../plugins/business/riyada` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Riyada

Entry point for business work in Arabic. Find out where the founder stands, then open the right skill. Ask one question at a time, four at most.

## Route

| He has | Open |
|---|---|
| a rough idea | `../../../plugins/business/riyada/skills/idea-check/SKILL.md` |
| an idea card and wants proof | the `../../../plugins/business/riyada/workflows/riyada-validate.js` workflow (pass `plugin_dir: ../../../plugins/business/riyada`, `today`, `workdir: riyada/<slug>`), or `../../../plugins/business/riyada/skills/idea-court/SKILL.md` |
| a market to size | `../../../plugins/business/riyada/skills/market-size/SKILL.md` |
| prices and costs | `../../../plugins/business/riyada/skills/unit-economics/SKILL.md` |
| a plan to launch in Saudi Arabia | `../../../plugins/business/riyada/skills/saudi-launch/SKILL.md` |
| no customers yet | `../../../plugins/business/riyada/skills/first-customers/SKILL.md` |
| a meeting with an investor or partner | `../../../plugins/business/riyada/skills/pitch/SKILL.md` |

## Work folder

Keep every file in `riyada/<slug>/`: `idea.md`, `market.md`, `numbers.md`, `validation.md`, `launch.md`, `interviews.md`, `pitch.md`.

## Other plugins

- Pitch deck: hand `pitch.md` to `$presentation`.
- Launch poster or ad: `$poster` or `$ad-montage` with `idea.md` as the brief.
- Deep research on one question: `$iq` or `$research-flow`.
- Messages to customers: `../../../plugins/learning/human-voice/skills/channel-write/SKILL.md`.

## Rules

- Every number has a source link or the word `assumed`.
- Recompute numbers with the `riyada-tools` MCP. Without the tools in the chat, run `node ../../../plugins/business/riyada/mcp/call_tool.mjs <tool> '<json>'`.
- Never promise funding, profit or a legal outcome.
- Reply in Arabic, short, with the next step.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `first-customers`: `../../../plugins/business/riyada/skills/first-customers/SKILL.md`
- `idea-check`: `../../../plugins/business/riyada/skills/idea-check/SKILL.md`
- `idea-court`: `../../../plugins/business/riyada/skills/idea-court/SKILL.md`
- `market-size`: `../../../plugins/business/riyada/skills/market-size/SKILL.md`
- `pitch`: `../../../plugins/business/riyada/skills/pitch/SKILL.md`
- `saudi-launch`: `../../../plugins/business/riyada/skills/saudi-launch/SKILL.md`
- `unit-economics`: `../../../plugins/business/riyada/skills/unit-economics/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `riyada` plugin. Where it says to run an agent, read `../../../plugins/business/riyada/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/riyada/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
