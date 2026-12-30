---
name: pixel-portrait-avatar-panel
description: "Four blind reviewers on finished avatars at once: pixel craft critic, likeness judge, small-size tester and QA auditor, merged into one ranked fix list. Use for: لجنة, راجعوا الأفاتار, رأي ثاني, avatar review panel."
---

# Avatar panel

Run the `$pixel-portrait-avatar-panel` workflow with `files`, `source`, `brief_path` and `pack_dir`. Fix in this order: QA failures, small size, likeness, craft. Report the picks and what is still weak, honestly.

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
