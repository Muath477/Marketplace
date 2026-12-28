---
description: "Test a prompt and get a verdict."
argument-hint: "[prompt-text-or-file-path]"
---

# `/prompt-engineering:audit` — تدقيق وفحص البرومبت قبل الاعتماد

دقّق البرومبت في `$ARGUMENTS` عبر `prompt-auditor-agent` و`prompt_lint_run`:

1. شغّل **`prompt_lint_run`** واختبر البرومبت على حالات طبيعية وصعبة وطرفية.
2. احسب درجة الوضوح والأسلوب للمبتدئ عبر **`prompt_voice_scorecard`**.
3. اعرض للمستخدم خلاصة بشرية واضحة من السطر الأول (أهم 1–3 تعديلات باللغة البيضاء) ثم القرار النهائي (`Verdict: ship` أو `Verdict: fix`).
