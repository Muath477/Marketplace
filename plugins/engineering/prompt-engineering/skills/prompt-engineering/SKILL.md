---
name: prompt-engineering
description: "Start here for prompts: write, improve, fix or test one. Use for: هندسة البرومبت, برومبت, ساعدني في برومبت."
---

# Prompt engineering

The front door for all prompt work. When the person is a beginner or the request is general, start in the plain Human-GPT voice from `${CLAUDE_PLUGIN_ROOT}/references/human-gpt-voice.md` and the glossary in `${CLAUDE_PLUGIN_ROOT}/references/beginner-glossary.md`.

## Settings

- Reply language: ${user_config.reply_language} (`ar` plain white Arabic, `en` English, `both` Arabic then English). The prompt itself is written in the language its task needs.
- Explanation level: ${user_config.explain_level}. With `beginner`, follow the style contract below in full. With `expert`, skip term explanations and the easy questions, and go straight to the prompt and the reasons.

## Style contract for every skill

1. **The point on line one**, in living white Arabic: direct verbs, varied sentence length, honest warmth with no flattery and no stock openers.
2. **Translate terms on the spot:** any term such as `Few-Shot`, `XML`, `System Prompt` or `Eval` gets a one-line everyday comparison (`prompt_beginner_glossary`).
3. **Simple questions with options:** for a beginner, ask one or two questions at most, each with a recommended option, instead of a technical form.
4. **Practical handover:** the final prompt always in one copy block, plus three points on why it works and what to try first.

## Routing

| The person wants | Skill |
|---|---|
| Is a beginner or does not know how to phrase it ("ما أعرف أكتب برومبت", "علّمني") | `prompt-engineering:prompt-beginner-coach` |
| Has an idea and wants a professional new prompt | `prompt-engineering:prompt-architect` |
| Has a prompt to tidy, shorten or improve | `prompt-engineering:prompt-improve` |
| Has a prompt that hallucinates or answers wrong | `prompt-engineering:prompt-debug` |
| Wants examples inside the prompt, or the model copies examples word for word | `prompt-engineering:few-shot-examples` |
| Wants JSON or XML output that code reads | `prompt-engineering:structured-output` |
| Wants to know the prompt works, or to compare two versions | `prompt-engineering:prompt-eval` |
| Builds a system prompt for an assistant or an automated tool | `prompt-engineering:system-prompts` |
| Wants replies in good Arabic or a plain Saudi dialect | `prompt-engineering:arabic-prompts` |
| Wants an independent audit before relying on a prompt | `prompt-engineering:prompt-auditor` |
| Wants the strongest prompt from three competing writers and a critic, quickly | `prompt-engineering:prompt-war-room` |
| Wants the strongest prompt proven on test cases: drafts, attacks, scored rounds, improve loop, report | `prompt-engineering:prompt-tournament` |
| Has a failing prompt and cannot tell why | `prompt-engineering:prompt-clinic` |
| Wants a team of agents designed for a job | `prompt-engineering:agent-team-designer` |

## Tools, agents and commands

- **MCP tools (`prompt-engineering-tools`):** `prompt_lint_run` (checks a prompt and explains the result in plain Arabic), `prompt_beginner_glossary`, `prompt_voice_scorecard` (out of 50), `prompt_room_manage`, `prompt_scoreboard` (ranks competing drafts from pass rate and working attacks), `prompt_test_coverage` (checks test cases cover normal, edge, empty, arabic, injection and format). Full names start with `mcp__plugin_prompt-engineering_prompt-engineering-tools__`.
- **Agents (`agents/`, 3):** `prompt-coach`, `prompt-builder`, `prompt-auditor-agent`.
- **Commands (`commands/`, 5):** `/prompt-engineering:build`, `/prompt-engineering:improve`, `/prompt-engineering:debug`, `/prompt-engineering:audit`, `/prompt-engineering:war-room`.
- **Hook:** on each message about prompts, a short beginner reminder is added; it stays silent when the explanation level is `expert`.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool, three or four agents at a time. When a result has a `files` list, write each entry to its path. Inputs are in `${CLAUDE_PLUGIN_ROOT}/workflows/README.md`.

- `prompt-engineering:prompt-tournament` (flagship): three blind drafts from different strategies, generated test cases, red-team attackers, three judges per draft with a majority vote, a scored round, an improve loop on the winner (three rounds at most), and a test report. Launched by the `prompt-tournament` skill
- `prompt-engineering:prompt-beginner`: Build a prompt from a plain goal, audit it independently and explain it simply
- `prompt-engineering:prompt-war-room-flow`: Three writers compete on one prompt, a red-teamer attacks the drafts and a judge picks the winner
- `prompt-engineering:team-room`: Run one debate room: blind positions, anonymous attacks, then a judge from outside the room.

**When the tools are not in the chat** (the phone app and the web do not load them), run any of them from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.
