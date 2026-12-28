---
description: "Write a message, email, post or review comment."
argument-hint: "[whatsapp|email|post|code-review|chat] [topic-or-draft]"
---

# `/write` — الكتابة المخصّصة حسب القناة

اكتب المطلوب في `$ARGUMENTS` متبعاً `skills/channel-write/SKILL.md` والأمثلة الثلاثة في `references/channel-presets.md`:

1. طابق حدود القناة ومفاتيح `style_dials` وبصمة `voice-dna.json`.
2. اكتب بجمل فعلية متباينة الطول تبدأ بالمقصود مباشرة.
3. تحقق عبر **`voice_ai_tell_lint`** و**`voice_readability_check`** (`mode` = القناة) و**`voice_scorecard`** (`/50`).
