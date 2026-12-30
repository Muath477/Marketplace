---
name: wazifa-outreach
description: "Writes short messages to recruiters and people who can refer you. Use for: راسل الريكروتر, رسالة لمسؤول التوظيف, اطلب ترشيح, message the recruiter, ask for a referral."
---

# Outreach

1. Start from a job in `wazifa/jobs.csv`. Best first: the recruiter named on the post, a person the user already knows there, a graduate of the same university or program in that team.
2. Use only what is on the post or the public professional profile, and only for this message. Keep no notes about the person.
3. Write under 80 words: who I am in one line, the job by name, one proof with a link, one easy question. A connection note stays under 200 characters, shows its count like `[187/200]`, names one real thing about the person and asks for nothing.
4. A referral request gives a way to say no, and goes only to someone who can judge the work.
5. Check with `$wazifa-human-voice`. The person sends it.
6. Add the date to `notes` in the list. Two follow-ups at most: after 4 days with something new, never "just following up", and 10 days after the first message a short one that closes the loop. Then stop. Set `next_step` to the next follow-up date.
7. No automated invites or messages, and no more than 20 invites a day, because LinkedIn limits accounts that do more.

Each message is written for its reader. The same text is never sent to a list of people.

The follow-up timing is adapted from `Jakeschincariol/linkedin-agent-skill` (MIT), with its license in `LICENSE-linkedin-agent`.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
