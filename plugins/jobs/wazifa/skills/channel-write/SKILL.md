---
name: channel-write
description: "Writes or adapts text for WhatsApp, email, a post, a code review or chat. Use for: اكتب واتساب, اكتب إيميل, اكتب بوست, channel write."
---

# Channel Write

يكتب ويعدّل النص ليناسب القناة المختارة (`whatsapp`, `email`, `post`, `code-review`, `chat`) مستفيداً من 3 أمثلة قبل/بعد في `../../references/voice/channel-presets.md`.

## خطوات الكتابة

1. افتح أمثلة وحدود القناة في `../../references/voice/channel-presets.md`.
2. التزم بـ `wazifa/voice-dna.json` ومفاتيح `style_dials` الأربعة (`warm`, `enthusiastic`, `headers_and_lists`, `emojis`).
3. اكتب بلغة فعلية واضحة تبدأ بالمقصود مباشرة.
4. تحقق عبر **`voice_ai_tell_lint`** و**`voice_readability_check`** (`mode` = القناة) و**`voice_scorecard`** (إعادة صياغة تلقائية إذا نزلت الدرجة عن 35/50).
