---
name: portfolio-studio-think-together
description: "Thinks with him before any design: short rounds of questions with a recommended answer each, about the job of the site, the reader, proof, his world, taste and limits, until brief.md is complete. Use for: فكر معي, اسألني, نبدأ البورتفوليو, قبل التصميم, think with me, discovery."
---

# Think together

The brief decides everything after it, so this step is never skipped.

1. Read `../../../plugins/design/portfolio-studio/references/process.md` and `../../../plugins/design/portfolio-studio/references/questions.md`.
2. Read what is already known (profile.md, facts.md, memory the session gives you). Never ask what you already know.
3. Run the `discovery-partner` agent, or the `../../../plugins/design/portfolio-studio/workflows/discovery.js` workflow when repos should be scanned at the same time.
4. Ask him at most three questions per round with the question tool, two to four choices each, the recommended one first with a one-line reason. Play back what you understood in two lines after each round.
5. Use personality sliders as choices (serious ←→ playful, quiet ←→ loud, classic ←→ experimental): distinctive work sits near one end.
6. Stop when brief.md answers: the reader, the 5-second message, the proof, his world, loves, hates, never, three feeling words.

Next step: `evidence` if proof is thin, otherwise `idea-lab`.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
