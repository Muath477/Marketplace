---
name: wazifa-voice-profile
description: "Builds your LinkedIn voice profile from your real posts. Use for: تعلم أسلوبي, ابني بروفايل صوتي, خل البوستات تشبهني, voice profile, learn my voice."
---

# Voice Profile

A thin entry for the profile mode of the humanizer, so it can be called by its own name.

1. Load `../../../plugins/jobs/wazifa/skills/humanizer/sub-skills/voice-profile.md` and follow it in full. The target file is `wazifa/linkedin/voice-profile.md` in the working folder; if it does not exist, start from `../../../plugins/jobs/wazifa/references/templates/voice-profile.md`.
2. Fill section 0 first (language and register): the main language of his posts, the Arabic register he uses and when, the English terms he keeps inside Arabic sentences, and the digits he uses. Take it from his own samples when he pasted some; ask only for what the samples do not show.
3. Samples can be Arabic, English or both. Read Arabic samples for sentence length, the dialect words he really uses, how he opens and closes, and what he never writes; do not describe an Arabic voice with English-only categories.
4. If `wazifa/linkedin/` sits inside a git repository, add it to `.gitignore` before writing.
5. Set `filled: yes` only when sections 0 to 5 hold real content from him. Never invent a signature line.

Output language: Arabic with technical terms in English.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
