---
name: portfolio-studio-first-glance
description: "Tests what the eye sees before reading: blurred and grayscale copies of the first screen, where contrast pulls the eye, and whether that matches the 5-second message in the brief. Use for: العين تشوف قبل ما تقرأ, أول نظرة, انطباع أول, 5 ثواني, first impression, blur test, glance test."
---

# First glance

1. Read `../../../plugins/design/portfolio-studio/references/first-glance.md`.
2. Take first-screen screenshots on phone (390×844) and desktop (1440×900) in both languages.
3. Run `glance_check` on each (`python3 ../../../plugins/design/portfolio-studio/scripts/glance_check.py <png>`).
4. Run the `glance-tester` agent with the screenshots and brief.md. It names the first three things the eye lands on and the reading path (top right first in Arabic).
5. Pass when the 5-second message is the first or second thing found and nothing animated competes with it after the first second.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
