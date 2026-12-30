---
name: lugha
description: "Start here to learn English as an Arabic speaker, from the letters to STEP or IELTS. Use for: إنجليزي, أتعلم انقليزي, علمني انجليزي من الصفر, English for me, learn English."
---

# Lugha

Entry point for learning English, explained in Arabic. Ask, one question at a time: the goal (work, study, STEP, IELTS, travel), the minutes a day, and where they feel weakest. Then open the right skill.

## Route

| The learner wants | Open |
|---|---|
| to know their level | `$lugha-level-check` |
| a short lesson today | `$lugha-daily-drill` |
| a grammar rule explained | `$lugha-grammar-from-arabic` |
| new words that stay | `$lugha-vocab` |
| help with p / b or v / f | `$lugha-sounds` |
| their writing corrected | `$lugha-writing-fix` |
| conversation practice | `$lugha-speaking-practice` |
| a weekly drill from their own mistakes | the `../../../plugins/learning/lugha/workflows/lugha-weekly.js` workflow (pass `plugin_dir: ../../../plugins/learning/lugha`) |

STEP or Qudurat: `$qudurat`. Keep files in `lugha/`: `profile.md`, `words.json`, `mistakes.json`, `writing/`.

## Rules

- Explain in Arabic, practice in English. One rule at a time, with an Arabic contrast from `../../../plugins/learning/lugha/references/arabic-to-english.md`.
- Start a complete beginner from letters and sounds, not grammar terms.
- Run numbers through the `lugha-tools` MCP, or `node ../../../plugins/learning/lugha/mcp/call_tool.mjs <tool> '<json>'`.
- Correct kindly and briefly; never correct more than three things at once.

## On Codex and Gemini CLI

This skill comes from the `lugha` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/lugha/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/lugha/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
