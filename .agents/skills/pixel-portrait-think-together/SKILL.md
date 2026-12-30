---
name: pixel-portrait-think-together
description: "Thinks with him before drawing: short rounds of questions with a recommended answer each about where the avatar lives, the smallest size, the feeling, what must stay recognizable, his world and colors, until avatar-brief.md is complete. Use for: فكر معي, اسألني قبل الرسم, وش يناسبني, think with me, avatar brief."
---

# Think together

1. Read `../../../plugins/design/pixel-portrait/references/questions.md`.
2. Run the `avatar-discovery` agent or the `../../../plugins/design/pixel-portrait/workflows/avatar-discovery.js` workflow.
3. Ask with the question tool: at most three questions per round, two to four choices each, the recommended one first with its reason. Play back what you understood after each round.
4. Never ask what you already know (the photo, his site colors, an earlier brief).
5. Next: `backdrop-lab` for a new backdrop, `create` for a new pixel avatar, or both.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
