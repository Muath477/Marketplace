---
name: study-brief-study-distill
description: "Shrinks slides or a chapter into a short study brief. Use for: لخص السلايدات, لخص الفصل, distill my notes."
---

# study-distill — تقطير المحاضرات والملفات بدون حشو

حوّل ملفات المحاضرات المزدحمة أو فصول الكتب إلى خلاصة دراسية حادة تحتفظ بالجوهر العلمي كاملاً وتحذف التمهيد والتكرار.

## خطوات التقطير

1. **تحديد نوع المادة:** هل النص يغلب عليه قوانين ومعادلات، أم آليات بيولوجية/طبية، أم مفاهيم برمجية وهندسية؟
2. **استخراج الأعمدة الأربعة فقط:**
   - **الأفكار الجوهرية:** جملة واحدة لكل مفهوم رئيسي مع مصطلحه العلمي الدقيق.
   - **القوانين والشروط:** المعادلة كما هي + متى تُستخدم ومتى لا تصلح (الشروط الحدية).
   - **الآلية المختصرة:** سلسلة السبب والنتيجة (أ ثم ب ثم ج) في أسطر قصيرة.
   - **نقاط الاختبار الحرجة:** ما يركز عليه الدكاترة عادة من فروقات ووحدات واستثناءات.
3. **حذف الحشو بلا خسارة علمية:** امسح المقدمات التاريخية غير المطلوبة في المنهج والجمل الحشوية التي تكرر نفس العنوان بصياغة أطول.
4. **التحقق عبر الماسح:** شغّل `study_fluff_scan` على الملخص النهائي وتأكد من بقاء المجموع ضمن ميزانية `lecture-summary` (نحو 320 كلمة لكل وحدة، أو مقسماً بوضوح إذا تعددت المواضيع) مع ذكر مصدر المحاضرة أو الفصل.

## On Codex and Gemini CLI

This skill comes from the `study-brief` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/study-brief/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/study-brief/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
