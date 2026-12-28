---
name: human-voice-rewrite-court
description: "Three rewrites in different registers compete, judges vote, the winner is fixed until it scores 35/50 with every fact kept. Use for: أقوى نسخة بشرية, خل كذا نسخة تتنافس, الرسالة مهمة وأبيها تطلع بشرية, rewrite court, best human rewrite."
---

# Human Voice Rewrite Court

Use this for a text that matters: an email to a manager, a public post, an application message, or a draft that still sounds machine-written after one rewrite.

## Run it

Run the workflow `human-voice:human-voice-rewrite-court` with:

- `text` (required): the draft to rewrite.
- `channel` (optional): `whatsapp`, `email`, `post`, `code-review` or `chat`. Default `chat`.
- `dialect`: pass the setting below unless the user names another.
- `reply_language`: pass the setting below.
- `voice_file` (optional): path to a `voice-dna.json` or `voice-profile.json`.
- `output_dir` (optional): folder for the saved file. Default `human-voice`.

Settings: dialect ${user_config.dialect}, reply language ${user_config.reply_language}.

## What happens

1. **Blind rewrites:** three `human-editor` agents rewrite the text alone, each in a different register: a colleague writing quickly, a clear professional message, and the plain shortest version.
2. **Court:** every rewrite faces three judges who try to break it: the `voice-auditor` (score under 35/50 or a flat voice), a fact keeper (any fact, number, name or link lost or added, checked with `voice_fact_diff`), and an AI-tell linter (`voice_ai_tell_lint`, `voice_readability_check`). A rewrite survives only when fewer than half of its judges break it. The survivor with the best average wins.
3. **Refine:** the auditor scores the winner out of 50 and lists fact issues. The editor fixes only what was named. At most three rounds; stop early when the score reaches 35 with no fact issue, or when a round makes no progress.

## After the run

Show the final text first, ready to copy. Then one line: which register won, the score out of 50, and any open fixes when the verdict is `needs-review`. Write the returned `files` only when the user asked to save it. Never send the message anywhere.

## Without the Workflow tool (claude.ai, mobile)

Follow the same three phases with the Agent tool, three or four agents at a time: three `human-voice:human-editor` agents for the blind rewrites, then three judges per rewrite, then one `human-voice:voice-auditor` and one editor per refine round. Keep the same vote rule and the three-round limit.
