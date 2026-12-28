---
name: clone-voice
description: "Learns your writing style from three or more of your own texts. Use for: قلد أسلوبي, استنسخ صوتي, هذا أسلوبي, clone voice."
---

# Clone Voice

يستخرج بصمتك الصوتية الشخصية (Few-Shot Stylometry) ويضبط مفاتيح النبرة الأربعة في `wazifa/voice-dna.json`.

## خطوات التنفيذ

1. اجمع 3 إلى 10 عينات حقيقية من كتابات المستخدم، واسأل عن تفضيله في مفاتيح `style_dials` الأربعة (`warm`, `enthusiastic`, `headers_and_lists`, `emojis`) إذا لزم.
2. استدعِ **`voice_extract_dna`** مع `{ samples, folder, author_name, dialect, style_dials }` لحفظ `wazifa/voice-dna.json`.
3. مرّر `folder` بقيمة `wazifa`، وبعدها تقرأ كل سكلات الكتابة هذه البصمة قبل ما تكتب.
