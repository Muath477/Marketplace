---
name: riyada
description: "Start here for a startup or a small business: test an idea, size the market, check the numbers, prepare the launch and the pitch. Use for: ريادة, فكرة مشروع, ستارت اب, مشروع صغير, startup, business idea."
---

# Riyada

Entry point for business work in Arabic. Find out where the founder stands, then open the right skill. Ask one question at a time, four at most.

## Route

| He has | Open |
|---|---|
| a rough idea | `$riyada-idea-check` |
| an idea card and wants proof | the `../../../plugins/business/riyada/workflows/riyada-validate.js` workflow (pass `plugin_dir: ../../../plugins/business/riyada`, `today`, `workdir: riyada/<slug>`), or `$riyada-idea-court` |
| a market to size | `$riyada-market-size` |
| prices and costs | `$riyada-unit-economics` |
| a plan to launch in Saudi Arabia | `$riyada-saudi-launch` |
| no customers yet | `$riyada-first-customers` |
| a meeting with an investor or partner | `$riyada-pitch` |

## Work folder

Keep every file in `riyada/<slug>/`: `idea.md`, `market.md`, `numbers.md`, `validation.md`, `launch.md`, `interviews.md`, `pitch.md`.

## Other plugins

- Pitch deck: hand `pitch.md` to `$presentation`.
- Launch poster or ad: `$poster` or `$ad-montage` with `idea.md` as the brief.
- Deep research on one question: `$iq` or `$research-flow`.
- Messages to customers: `$human-voice-channel-write`.

## Rules

- Every number has a source link or the word `assumed`.
- Recompute numbers with the `riyada-tools` MCP. Without the tools in the chat, run `node ../../../plugins/business/riyada/mcp/call_tool.mjs <tool> '<json>'`.
- Never promise funding, profit or a legal outcome.
- Reply in Arabic, short, with the next step.

## On Codex and Gemini CLI

This skill comes from the `riyada` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/riyada/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/riyada/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
