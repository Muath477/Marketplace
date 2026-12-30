---
name: wazifa-human-voice
description: "The writing check for every text in the job search: natural, true, in your voice. Use for: أسلوب بشري, خله بأسلوبي, راجع الصياغة, make it sound like me."
---

# Human voice

Rules in `../../../plugins/jobs/wazifa/references/voice/`: `core-instructions.md` first, then `banned-phrases.md`, `channel-presets.md`, `before-after-examples.md` and `stop-slop-rubric.md` as needed. `wazifa/voice-dna.json`, when it exists, beats every general rule.

## Pick

| Need | Skill |
|---|---|
| Learn the person's voice from three or more samples | `$wazifa-clone-voice` |
| Rewrite a stiff draft | `$wazifa-humanize-text` |
| Write for WhatsApp, email or a post | `$wazifa-channel-write` |
| English LinkedIn text | `$wazifa-humanizer` |
| Arabic LinkedIn text | `$wazifa-arabic-posts` |

## Check any text

1. Match the type. **CV:** short verb-first lines, no "I", no adjectives about the person. **Letter or email:** one specific reason, one proof, one request. **Profile:** first person, plain, one idea a paragraph.
2. Fix in this order: the first line, phrases that sound translated, sentences of equal length, repeated ideas.
3. When the `human-voice-tools` tools are available, run `voice_ai_tell_lint` and `voice_readability_check`, then `voice_scorecard`. Without them, score by hand with the rubric. Under 35 of 50, rewrite the weakest parts.
4. Compare every name, date, number and claim with the text before the edit. They must be identical.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
