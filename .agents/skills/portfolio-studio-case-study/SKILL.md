---
name: portfolio-studio-case-study
description: "Writes one project page as an engineering case study: his part, stat tiles with sources, a demo loop, an architecture diagram, two or three decisions with their cost, the outcome and honest limits. Use for: صفحة مشروع, كيس ستدي, اشرح مشروعي, case study, project page."
---

# Case study

1. Follow `../../../plugins/design/portfolio-studio/references/case-study-template.md`.
2. Fill the project block in profile.md: `slug`, `year`, `role_*`, `stats_*` (semicolon list), `media` and `media2` (names of loops from `evidence`), `diagram_*` (`A -> B | C -> D`, where `->` is a step and `|` stacks parts), `decision_N_*` and `cost_N_*`, `result_*`, `limits_*`, and `gate` (the step index of a human approval, which adds a press-and-hold Allow button).
3. Decisions come from his decision records and architecture docs, never from guesses.
4. Every number must pass `check_facts` against facts.md.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
