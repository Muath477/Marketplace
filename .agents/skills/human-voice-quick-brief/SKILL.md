---
name: human-voice-quick-brief
description: "Sums up anything in three to six clear lines. Use for: باختصار, الزبدة, لخص بسرعة, quick, tldr."
---

# Quick Brief

يختصر الفكرة كلها في 3 إلى 6 أسطر طبيعية كأن خبيراً رد عليك برسالة واحدة مباشرة.

## القواعد الملزمة

- **الميزانية:** من **3 إلى 6 أسطر** (بحد أقصى ~90 كلمة).
- **بلا تحمية:** ادخل في الجواب من أول كلمة بدون «باختصار شديد» أو «خلاصة القول».
- **ألفاظ عادية واضحة (Paul Graham):** استبدل أي مصطلح متكلف بكلمة يومية مألوفة، وامنع «ليس مجرد X بل Y» وثلاثيات الصفات.
- **الفحص:** شغّل **`voice_readability_check`** بوضع `mode: "quick"` و**`voice_ai_tell_lint`** للتأكد من نظافة النص وحدود الطول.

## On Codex and Gemini CLI

This skill comes from the `human-voice` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/human-voice/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/human-voice/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
