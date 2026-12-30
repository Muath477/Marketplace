---
name: poster-poster-idea-lab
description: "Sharpens a vague poster idea with one question at a time. Use for: فكر معي بالبوستر, عندي فكرة بوستر, poster idea lab."
---

# Poster Idea Lab (`فكرة البوستر من الأساس`)

Before writing `brief.md`, make sure the **idea itself** deserves a poster and has one sharp hook.

## Steps

1. **One Question at a Time (max 3–4 rounds):**
   - Who is the single person passing by or scrolling who must stop?
   - What exact promise or tension makes them care in 3 seconds?
   - What single action must they take (scan QR, register, visit booth, buy)?
   - What cliché in this category will we explicitly refuse?
2. **Offer 3 Distinct Concept Angles:** e.g., Pain/Urgency angle, Social-Proof/Number angle, Curiosity/Contrarian angle.
3. **Save `posters/<slug>/idea-card.md`:** Include Target Viewer, Core Promise, 3-Second Hook Tension, Required Facts vs `[HYPOTHESIS]` assumptions, Single CTA, and Visual Anti-Goals.
4. **Next Step:** Hand off to `poster-market-intel` (or `poster-stress-test`) before locking `brief.md`.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
