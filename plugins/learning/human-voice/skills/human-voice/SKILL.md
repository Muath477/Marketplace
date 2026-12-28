---
name: human-voice
description: "Start here for natural human writing in Arabic or English, in your own voice. Use for: أسلوب بشري, نفس شات جبتي, قلد أسلوبي."
---

# human-voice: the human writing style

The plugin describes **what to write** and **why**, in positive terms, with before/after examples for each channel and a self-score out of 50. It also runs on its own at session start through `hooks/hooks.json`, as quiet preference facts.

Settings: reply language ${user_config.reply_language} (`ar`, `en`, or `both` with Arabic first). Dialect ${user_config.dialect}: `saudi` means clear white Saudi Arabic the way a Riyadh colleague writes, `white-arabic` means Arabic any Arab reader understands, close to speech, `fusha` means light modern standard Arabic, plain and never stiff. A dialect in `voice-dna.json` or in the user's request wins over this setting.

## Core references

- Positive instructions and the style dials: `../../references/core-instructions.md`
- Scoring rubric out of 50 (`stop-slop`): `../../references/stop-slop-rubric.md`
- 15 before/after examples across the five channels: `../../references/channel-presets.md`
- Research basis: `../../references/research-basis.md`
- Pattern dictionary and replacements: `../../references/banned-phrases.md`

## The five pillars

1. **Point first, honest warmth:** the answer on line 1, with a gentle correction when an assumption is wrong, because honesty builds trust.
2. **Real white Arabic:** live verb sentences («طوّرنا», «أرسل الفريق») instead of «تم + من قبل» templates and heavy verbal nouns.
3. **Varied rhythm and the four tone dials:** `warm`, `enthusiastic`, `headers_and_lists`, `emojis`, following `voice-dna.json`.
4. **Real channel examples:** match the examples in `channel-presets.md` and `voice-dna.json` (AL-QASIDA guidance).
5. **Self quality gate (`voice_scorecard`):** below **35/50**, rewrite with a focus on the weakest axes, then check with `voice_ai_tell_lint`.

## Quick routing

| Need | Skill / command |
|---|---|
| Explain an idea or code step by step | `explain-clear` or `/explain` |
| Turn a draft into human writing with a `/50` score | `humanize-text` or `/humanize` |
| The gist in 3 to 6 lines | `quick-brief` or `/quick` |
| Clone your voice and set the 4 dials | `clone-voice` or `/clone-voice` |
| Write for one channel (`whatsapp`/`email`/`post`/`code-review`/`chat`) | `channel-write` or `/write` |
| An important text: three rewrites compete, judges vote, winner fixed until 35/50 | `human-voice-rewrite-court` |
| Check the style and score out of 50 | **`voice_ai_tell_lint`** + **`voice_readability_check`** + **`voice_scorecard`** or `/lint` |

## Workflows and tools

- `human-voice:human-voice-rewrite-court`: three blind rewrites in different registers, a voice auditor, a fact keeper and an AI-tell linter vote on each, and the winner is fixed until it scores 35/50 with every fact kept (three rounds at most). Input `text`, optional `channel`, `dialect`, `voice_file`. Launch it through the `human-voice-rewrite-court` skill.
- `human-voice:rewrite-and-score`: an editor writes, an independent auditor scores, rewrite until it passes or three rounds end. Input `text`, optional `channel` and `voice_file`. Runs in Claude Code; without it, follow the same steps with the Agent tool.
- MCP tools (`mcp__plugin_human-voice_human-voice-tools__<tool>`): `voice_ai_tell_lint`, `voice_readability_check`, `voice_tone_profile`, `voice_extract_dna`, `voice_scorecard`, and `voice_fact_diff` (compares a source with its rewrite and lists numbers, links, emails, @handles and Latin-letter names that were lost or added).
- When the plugin tools do not show up in the chat (mobile and web), run them from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
