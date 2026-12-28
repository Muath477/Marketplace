---
description: "Have three writers compete on a prompt."
argument-hint: "[important-prompt-goal]"
---

# `/prompt-engineering:war-room` — غرفة منافسة لأقوى برومبت

شغّل منافسة البرومبت لـ `$ARGUMENTS` عبر `skills/prompt-war-room/SKILL.md` (أو `prompt-engineering:prompt-war-room-flow`):

1. أخبر المستخدم في سطر عربي واحد أن الغرفة بدأت (3 كتّاب مستقلين + مختبِر ثغرات + حكم).
2. بعد اختيار النسخة الفائزة وفحصها بـ **`prompt_lint_run`** و`prompt-auditor-agent`، اشرحها للمستخدم بأسلوب Human-GPT بسيط: وش فاز، ليش تفوّق، والبرومبت الفائز جاهز في صندوق نسخ واحد.
