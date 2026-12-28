---
description: "Learn your writing style from your texts."
argument-hint: "[folder-or-pasted-writing-samples]"
---

# `/clone-voice` — استنساخ بصمتك الصوتية الشخصية

حلّل عينات كتابة المستخدم في `$ARGUMENTS` متبعاً `skills/clone-voice/SKILL.md`:

1. إذا كانت العينات أقل من 3 نصوص حقيقية، اطلب من المستخدم 3 إلى 5 رسائل أو بوستات كتبها بنفسه (في سؤال واحد سريع).
2. شغّل أداة MCP **`voice_extract_dna`** مع العينات لحفظ `voice-dna.json` في مجلد المشروع (أو عرض النتيجة مباشرة).
3. اعرض ملخص البصمة في 4 أسطر (متوسط طول الجملة، مقياس Burstiness، اللهجة/النمط الغالب، أبرز 5 كلمات مميزة) وأكّد أنها صارت فعّالة تلقائياً عبر الـ Hook.
