---
name: riyada
description: "Start here for a startup or a small business: test an idea, size the market, check the numbers, prepare the launch and the pitch. Use for: ريادة, فكرة مشروع, ستارت اب, مشروع صغير, startup, business idea."
---

# Riyada

Entry point for business work in Arabic. Find out where the founder stands, then open the right skill. Ask one question at a time, four at most.

## Route

| He has | Open |
|---|---|
| a rough idea | `riyada:idea-check` |
| an idea card and wants proof | the `riyada:riyada-validate` workflow (pass `plugin_dir: ${CLAUDE_PLUGIN_ROOT}`, `today`, `workdir: riyada/<slug>`), or `riyada:idea-court` |
| a market to size | `riyada:market-size` |
| prices and costs | `riyada:unit-economics` |
| a plan to launch in Saudi Arabia | `riyada:saudi-launch` |
| no customers yet | `riyada:first-customers` |
| a meeting with an investor or partner | `riyada:pitch` |

## Work folder

Keep every file in `riyada/<slug>/`: `idea.md`, `market.md`, `numbers.md`, `validation.md`, `launch.md`, `interviews.md`, `pitch.md`.

## Other plugins

- Pitch deck: hand `pitch.md` to `presentation:presentation`.
- Launch poster or ad: `poster:poster` or `ad-montage:ad-montage` with `idea.md` as the brief.
- Deep research on one question: `iq:iq` or `research-flow:research-flow`.
- Messages to customers: `human-voice:channel-write`.

## Rules

- Every number has a source link or the word `assumed`.
- Recompute numbers with the `riyada-tools` MCP. Without the tools in the chat, run `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
- Never promise funding, profit or a legal outcome.
- Reply in Arabic, short, with the next step.
