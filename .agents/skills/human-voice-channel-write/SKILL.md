---
name: human-voice-channel-write
description: "Writes or adapts text for WhatsApp, email, a post, a code review or chat. Use for: اكتب واتساب, اكتب إيميل, اكتب بوست, channel write."
---

# Channel Write

يكتب ويعدّل النص ليناسب القناة المختارة (`whatsapp`, `email`, `post`, `code-review`, `chat`) مستفيداً من 3 أمثلة قبل/بعد في `../../references/channel-presets.md`.

## خطوات الكتابة

1. افتح أمثلة وحدود القناة في `../../references/channel-presets.md`.
2. التزم بـ `voice-dna.json` ومفاتيح `style_dials` الأربعة (`warm`, `enthusiastic`, `headers_and_lists`, `emojis`).
3. اكتب بلغة فعلية واضحة تبدأ بالمقصود مباشرة.
4. تحقق عبر **`voice_ai_tell_lint`** و**`voice_readability_check`** (`mode` = القناة) و**`voice_scorecard`** (إعادة صياغة تلقائية إذا نزلت الدرجة عن 35/50).

## On Codex and Gemini CLI

This skill comes from the `human-voice` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/human-voice/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/human-voice/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
