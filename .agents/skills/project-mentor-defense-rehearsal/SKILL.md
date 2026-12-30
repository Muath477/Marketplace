---
name: project-mentor-defense-rehearsal
description: "A six-round mock project defense with a score. Use for: مناقشة المشروع, بروفة المناقشة, جهزني للمناقشة, mock defense."
---

# defense-rehearsal — بروفة مناقشة المشروع من 6 جولات

حاكي لجنة مناقشة مصغرة من 6 أسئلة سريعة تتوزع على الشخصيات الثلاث (`tech-expert`، `mentor`، `everyday-person`)، سؤالاً واحداً في كل دور، حتى يجهز الطالب أو المؤسس لأي نقاش حقيقي.

## خطة الجولات الست

1. **الجولة 1 (`everyday-person` — القيمة):** وش يسوي المشروع في كلمتين ولمين؟
2. **الجولة 2 (`mentor` — الميزة الجوهرية):** وش المشكلة اللي فعلاً توجع المستخدم ووش البديل اللي بيتركه عشانك؟
3. **الجولة 3 (`tech-expert` — الهيكلة والستاك):** رحلة الطلب وسبب اختيار الستاك بدل البديل الأبسط.
4. **الجولة 4 (`tech-expert` — البيانات والأمان):** أكبر نقطة اختناق في قاعدة البيانات وكيف تمنع وصول عميل لبيانات غيره.
5. **الجولة 5 (`everyday-person` — الفشل والثقة):** لو قطع النت أو انضغط زر الدفع مرتين وش يصير قدام العميل؟
6. **الجولة 6 (`mentor` — التوسع والاختبار القادم):** أرخص اختبار واقعي هذا الأسبوع أو الرقم الأهم اللي تراقبه.

## قواعد الإدارة والتقييم
- لا تطرح الجولة التالية قبل أخذ إجابة المستخدم على الجولة الحالية وفحصها عبر `mentor_answer_check` (مع سؤال متابعة واحد سريع فقط إذا كانت الإجابة عامة جداً أو فيها مصطلح صعب في دور الشخص العادي).
- بعد الجولة 6، شغّل `mentor_defense_scorecard` على المحاور الخمسة من 50 (`problem_clarity`, `tech_depth`, `edge_cases_and_risk`, `plain_communication`, `ownership_and_honesty`).
- اعرض الـ `verdict` (`ready` أو `practice-more`) وأعد صياغة أضعف إجابتين له بأسلوب واثق ومقنع ليحفظ فكرتها قبل العرض الحقيقي.

## On Codex and Gemini CLI

This skill comes from the `project-mentor` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/project-mentor/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/project-mentor/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
