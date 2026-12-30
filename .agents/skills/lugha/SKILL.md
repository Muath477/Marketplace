---
name: lugha
description: "Start here to learn English as an Arabic speaker, from the letters to STEP or IELTS. Use for: إنجليزي, أتعلم انقليزي, علمني انجليزي من الصفر, English for me, learn English."
---

> Paths that start with `../../../plugins/learning/lugha` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Lugha

Entry point for learning English, explained in Arabic. Ask, one question at a time: the goal (work, study, STEP, IELTS, travel), the minutes a day, and where they feel weakest. Then open the right skill.

## Route

| The learner wants | Open |
|---|---|
| to know their level | `../../../plugins/learning/lugha/skills/level-check/SKILL.md` |
| a short lesson today | `../../../plugins/learning/lugha/skills/daily-drill/SKILL.md` |
| a grammar rule explained | `../../../plugins/learning/lugha/skills/grammar-from-arabic/SKILL.md` |
| new words that stay | `../../../plugins/learning/lugha/skills/vocab/SKILL.md` |
| help with p / b or v / f | `../../../plugins/learning/lugha/skills/sounds/SKILL.md` |
| their writing corrected | `../../../plugins/learning/lugha/skills/writing-fix/SKILL.md` |
| conversation practice | `../../../plugins/learning/lugha/skills/speaking-practice/SKILL.md` |
| a weekly drill from their own mistakes | the `../../../plugins/learning/lugha/workflows/lugha-weekly.js` workflow (pass `plugin_dir: ../../../plugins/learning/lugha`) |

STEP or Qudurat: `$qudurat`. Keep files in `lugha/`: `profile.md`, `words.json`, `mistakes.json`, `writing/`.

## Rules

- Explain in Arabic, practice in English. One rule at a time, with an Arabic contrast from `../../../plugins/learning/lugha/references/arabic-to-english.md`.
- Start a complete beginner from letters and sounds, not grammar terms.
- Run numbers through the `lugha-tools` MCP, or `node ../../../plugins/learning/lugha/mcp/call_tool.mjs <tool> '<json>'`.
- Correct kindly and briefly; never correct more than three things at once.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `daily-drill`: `../../../plugins/learning/lugha/skills/daily-drill/SKILL.md`
- `grammar-from-arabic`: `../../../plugins/learning/lugha/skills/grammar-from-arabic/SKILL.md`
- `level-check`: `../../../plugins/learning/lugha/skills/level-check/SKILL.md`
- `sounds`: `../../../plugins/learning/lugha/skills/sounds/SKILL.md`
- `speaking-practice`: `../../../plugins/learning/lugha/skills/speaking-practice/SKILL.md`
- `vocab`: `../../../plugins/learning/lugha/skills/vocab/SKILL.md`
- `writing-fix`: `../../../plugins/learning/lugha/skills/writing-fix/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `lugha` plugin. Where it says to run an agent, read `../../../plugins/learning/lugha/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/lugha/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
