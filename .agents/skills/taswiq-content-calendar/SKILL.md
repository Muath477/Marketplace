---
name: taswiq-content-calendar
description: "Builds a posting calendar for the Saudi week and fills each slot with a topic tied to the position. Use for: جدول محتوى, خطة نشر, content calendar."
---

# Content calendar

1. Run `taswiq_content_calendar` with the start date, the days and posts per week per channel.
2. Fill each topic from the position and the buyer's complaints. Mix: show the problem, show the proof, answer a question, a behind-the-scenes, one clear offer per week.
3. Check the dates against national days, Ramadan and school seasons on an official calendar, with the link.
4. Write `calendar.md` as a table. Drafts of each post go through `$human-voice-channel-write`; images through `$poster`; videos through `$ad-montage`.

## On Codex and Gemini CLI

This skill comes from the `taswiq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/marketing/taswiq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/marketing/taswiq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
