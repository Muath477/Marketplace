---
name: portfolio-studio-design
description: "Picks the portfolio look from what live portfolios do now and locks the theme: colors in light and dark, fonts for Arabic and Latin, motion rules. Use for: شكل البورتفوليو, الثيم, الألوان, portfolio design, theme."
---

# Design

1. Start from the concept he picked in `idea-lab` and its palette. Without one, run `idea-lab` first; three generic directions are not enough.
2. Run the `design-director` agent with the concept, brief.md, the palette tokens and the `trends` rows if they exist.
3. It locks the layout (`drawing`, `notebook`, `sidebar` or a classic theme as the base), type, motion and the signature interaction. When no concept exists it proposes three directions that differ in one real idea each, every one built on a live pattern with its source, then recommends one with the condition that would flip the choice.
4. The built-in layouts and themes are starting points; the agent may change their colors in `scripts/themes.py` style, keeping AA contrast in both modes.
5. Fixed rules: Arabic text in a real Arabic font, the pixel font only on Latin headings, logical CSS properties so RTL and LTR both work, no skill bars, no purple glow gradients, motion that explains or delights and stops under reduced motion.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
