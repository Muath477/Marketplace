---
name: lugha-level-check
description: "A ten-minute check of reading, grammar, vocabulary and listening with a rough level from starter to B2. Use for: كم مستواي بالانجليزي, تحديد مستوى, English level."
---

# Level check

1. Five short items for each part: vocabulary, grammar, reading. Listening needs audio: when the session can play a sentence aloud, give five items; otherwise skip listening and say the level is from the other parts only.
2. Start easy and stop a part after two wrong answers in a row.
3. Turn each part into 0 to 100 and run `lugha_level_estimate`.
4. Save the result in `profile.md` and say the next step in one line.

## On Codex and Gemini CLI

This skill comes from the `lugha` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/lugha/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/lugha/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
