---
description: "Rewrite a text so it sounds human."
argument-hint: "[text-or-file-path]"
---

# `/humanize` — التحويل للأسلوب البشري مع التقييم الذاتي

أعد صياغة `$ARGUMENTS` متبعاً `skills/humanize-text/SKILL.md` و`references/core-instructions.md`:

1. شغّل **`voice_ai_tell_lint`** و**`voice_readability_check`** على النص الأصلي.
2. أعد الكتابة بأسلوب إيجابي مباشر بالعربية البيضاء والجمل الفعلية الحية وفق أمثلة `voice-dna.json` ومفاتيح `style_dials`.
3. قيّم النسخة الجديدة عبر **`voice_scorecard`** من 50؛ وإذا نزلت الدرجة عن **35/50** أعد صياغة المحاور الأضعف قبل العرض، وتأكد من نجاح `voice_ai_tell_lint`.
