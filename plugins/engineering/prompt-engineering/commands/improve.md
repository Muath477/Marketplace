---
description: "Improve a prompt you have."
argument-hint: "[existing-prompt-or-file-path]"
---

# `/prompt-engineering:improve` — تحسين البرومبت وشرحه ببساطة

حسّن البرومبت في `$ARGUMENTS` متبعاً `skills/prompt-improve/SKILL.md` و`references/human-gpt-voice.md`:

1. شغّل **`prompt_lint_run`** على النسخة القديمة لاكتشاف الأخطاء باللغة العربية المبسطة.
2. أصلح الغموض، الصيغ السلبية المكدسة، أو نقص الأمثلة/تنسيق الإخراج، ثم أعد تشغيل **`prompt_lint_run`**.
3. اعرض للمستخدم: جدول مبسط (`قبل | بعد | ليش هذا أفضل`)، ثم البرومبت المحسّن كاملاً في صندوق نسخ واحد، ثم فحصاً سريعاً عبر **`prompt_voice_scorecard`**.
