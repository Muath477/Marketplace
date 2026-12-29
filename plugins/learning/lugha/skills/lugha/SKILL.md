---
name: lugha
description: "Start here to learn English as an Arabic speaker, from the letters to STEP or IELTS. Use for: إنجليزي, أتعلم انقليزي, علمني انجليزي من الصفر, English for me, learn English."
---

# Lugha

Entry point for learning English, explained in Arabic. Ask, one question at a time: the goal (work, study, STEP, IELTS, travel), the minutes a day, and where they feel weakest. Then open the right skill.

## Route

| The learner wants | Open |
|---|---|
| to know their level | `lugha:level-check` |
| a short lesson today | `lugha:daily-drill` |
| a grammar rule explained | `lugha:grammar-from-arabic` |
| new words that stay | `lugha:vocab` |
| help with p / b or v / f | `lugha:sounds` |
| their writing corrected | `lugha:writing-fix` |
| conversation practice | `lugha:speaking-practice` |
| a weekly drill from their own mistakes | the `lugha:lugha-weekly` workflow (pass `plugin_dir: ${CLAUDE_PLUGIN_ROOT}`) |

STEP or Qudurat: `qudurat:qudurat`. Keep files in `lugha/`: `profile.md`, `words.json`, `mistakes.json`, `writing/`.

## Rules

- Explain in Arabic, practice in English. One rule at a time, with an Arabic contrast from `${CLAUDE_PLUGIN_ROOT}/references/arabic-to-english.md`.
- Start a complete beginner from letters and sounds, not grammar terms.
- Run numbers through the `lugha-tools` MCP, or `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
- Correct kindly and briefly; never correct more than three things at once.
