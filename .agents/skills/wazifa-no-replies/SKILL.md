---
name: wazifa-no-replies
description: "Finds out why applications get no answer. Use for: ما أحد يرد علي, ليش ما يجيني رد, قدمت كثير وما فيه نتيجة, no replies, why am I not getting interviews."
---

# No replies

1. Read `wazifa/jobs.csv` and the sent job folders. Under ten finished applications, or under two weeks since sending: say it is too early to judge, and continue only if the person wants.
2. Run these checks apart from each other, with an agent for each when available:
   - **Replies:** `reply-reader` on the mail, spam included. A missed reply is the cheapest fix.
   - **Match:** for each job sent, must-haves proven against must-haves asked, and years asked.
   - **CV:** `cv-reviewer` on the three most sent files.
   - **Channel and timing:** site, days between posting and applying, own form or quick apply.
   - **Profiles:** `$wazifa-profile-room` questions on LinkedIn and GitHub.
3. Put the findings side by side. A cause counts when the numbers show it, for example "8 of 12 asked for three years or more".
4. Name the most likely cause, how sure it is, and what else could explain it.
5. Suggest one change for the next ten applications, and what result would show it worked. Changing everything at once teaches nothing.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
