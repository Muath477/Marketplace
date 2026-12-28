---
description: "Fix a prompt that misbehaves."
argument-hint: "[prompt-and-what-went-wrong]"
---

# `/prompt-engineering:debug` — حل مشاكل البرومبت خطوة بخطوة

شخّص مشكلة البرومبت في `$ARGUMENTS` متبعاً `skills/prompt-debug/SKILL.md` و`references/human-gpt-voice.md`:

1. لخّص السبب الأساسي في أول سطر بلغة عربية بسيطة بدون مصطلحات جافة (أو قرّب المصطلح بتشبيه يومي عبر `prompt_beginner_glossary`).
2. عالج سبباً واحداً في المرة (تعديل موضعي لا هدم كامل) وافحص التعديل بأداة **`prompt_lint_run`**.
3. أعطِ المستخدم النسخة المعدّلة جاهزة للنسخ مع مثال مدخل واحد يختبر به إن المشكلة راحت فعلاً بدون ما يخرب الباقي.
