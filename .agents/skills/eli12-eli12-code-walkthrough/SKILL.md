---
name: eli12-eli12-code-walkthrough
description: "Walks through code step by step for someone who never coded. Use for: اشرح الكود لمبتدئ, وش يسوي هذا الكود, explain this code simply."
---

# ELI12 Code Walkthrough — شرح الكود لمن لم يبرمج من قبل

اشرح أي كود أو دالة وكأنك تشرح خطوات وصفة أو قواعد لعبة جديدة لصديق ذكي عمره 12 سنة، بدون رمي مصطلحات البرمجة المعقدة.

## طريقة العمل

1. **الفكرة الكاملة في سطر واحد أولاً:** قبل أي تفصيل، قل ماذا يفعل الكود كله من بعيد (مثلاً: "هذا الكود عبارة عن حارس باب يتأكد إن كلمة السر صح قبل ما يدخل اللاعب").
2. **قص الكود لقطع صغيرة (3 إلى 6 أسطر في كل خطوة):** لا ترمِ 50 سطراً دفعة واحدة.
3. **ترجمة الأشياء الحقيقية بكلمات يومية:**
   - المتغيرات (`variable`) = "صندوق محفوظة فيه قيمة كذا".
   - الشروط (`if / else`) = "لو صار كذا، سوّ كذا، وإلا سوّ كذا".
   - الحلقات (`for / while`) = "يمر على القائمة واحد واحد لين تخلص".
   - الدوال (`function`) = "زر جاهز إذا ضغطناه ينفذ هذه الخطوات".
   - الاستدعاء الشبكي / قاعدة البيانات = "يروح يطلب المعلومة من المخزن ويرجع بها".
4. **تتبّع مثال حقيقي بالأرقام أو الأسماء:** مرّر قيمة حقيقية (مثلاً: الاسم = "عمر"، العمر = 12) وأرِه وش يصير سطر بسطر.
5. **فحص الجودة:** راجع الشرح بـ `eli12_jargon_scan` وتأكد أنه ما بقيت أي كلمة إنجليزية بدون معناها العربي البسيط.

## On Codex and Gemini CLI

This skill comes from the `eli12` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/eli12/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/eli12/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
