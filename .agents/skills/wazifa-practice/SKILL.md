---
name: wazifa-practice
description: "Plans and runs interview practice for one job: behavioral stories, coding and system design, from the job post and the CV. Use for: جهزني للمقابلة, تمرين مقابلة, mock interview, interview practice."
---

# Practice

1. Read the job post and the CV, and ask once for the interview date and type if not given.
2. Build the plan with `$wazifa-interview`: the likely questions and the stories from `wazifa/linkedin/story-bank.md`.
3. Add practice by type, only from installed partners:
   - behavioral: `/swe-interview-coach:mock-behavioral`, or `$wazifa-interview-room`
   - coding: `algo-sensei` hints first, then `/swe-interview-coach:mock-coding`
   - system design: `/swe-interview-coach:mock-sysdesign`
4. After each mock, write two lines: what went well, the one thing to fix next time.

## Rules

- Stories come from the user's real work only.
- One mock at a time; the user decides when to stop.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
