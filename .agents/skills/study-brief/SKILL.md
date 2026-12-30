---
name: study-brief
description: "Explains a scientific or academic topic from trusted sources, with no filler. Use for: اشرح لي الموضوع للاختبار, ملخص علمي, study brief."
---

# study-brief — البحث العلمي والشرح بدون حشو

ابحث في المصادر الموثوقة أولاً، ثم قدّم المادة العلمية في صياغة **Human-GPT العربية البيضاء** المركّزة: كل جملة تحمل قيمة، بدون مقدمات إنشائية ولا تكرار.

## المراجع المرافقة
- دليل الأسلوب بدون حشو والأمثلة الخمسة: `../../../plugins/learning/study-brief/references/zero-fluff-guide.md`
- بروتوكول البحث والمصادر: `../../../plugins/learning/study-brief/references/research-protocol.md`
- مقياس الجودة من 50 نقطة: `../../../plugins/learning/study-brief/references/clarity-rubric.md`

## خطوات العمل

1. **خطة البحث والميزانية:** استدعِ `study_source_plan` مع الموضوع ومستوى الطالب والهدف (`understand` أو `exam` أو `lecture-summary`) لضبط ميزانية الكلمات واستعلامات البحث.
2. **البحث والتحقق أولاً:**
   - ابحث في المراجع الموثوقة (كتب جامعية، MIT OCW، OpenStax، PubMed/IEEE/RFC، أو ملفات المقرر المرفقة).
   - طابِق التعريف، القانون/المعادلة، والوحدات بين مصدرين. إذا لم يتوفر بحث أو تعذّر التحقق من رقم أو مرجع، صرّح بذلك بوضوح بدون أي اختلاق.
3. **الكتابة بالقالب الخماسي الصارم:**
   - **الزبدة العلمية:** سطر أو سطران بالمعنى الدقيق + المصطلح الإنجليزي ومعناه العربي المختصر بين قوسين في أول ظهور.
   - **كيف تشتغل (الآلية / القانون):** 3 إلى 4 خطوات مرقمة أو قانون واضح بالوحدات، بأفعال عربية نشطة.
   - **مثال تطبيقي محلول:** مثال واحد ملموس بالأرقام أو الحالة الحقيقية.
   - **فخاخ الاختبار والمتشابهات:** 2 إلى 3 نقاط تحمي الطالب من اللبس في الامتحان.
   - **المصادر الموثقة:** سطران في النهاية بالمراجع الحقيقية التي اعتمدت عليها.
4. **مفاتيح الأسلوب (Zero-Fluff Dials):**
   - `warm`: medium (ودود ومركّز) | `enthusiastic`: low | `headers_and_lists`: tight | `emojis`: none
   - فقرات من 2-3 سطور فقط؛ لا مقدمات ("بالتأكيد"، "في عالمنا اليوم") ولا خاتمات إنشائية.
5. **فحص الحشو والجودة قبل التسليم:**
   - مرّر الشرح على `study_fluff_scan` وتأكد من خلوه من الحشو والفقرات الطويلة ووجود سطر المصادر.
   - قَيّم الشرح عبر `study_quality_scorecard`؛ وأي نتيجة أقل من 35/50 أو أي محور تحت 7 يجب اختصارها أو تقوية مرجعها فوراً.

## الورك فلو والأدوات

- `../../../plugins/learning/study-brief/workflows/brief-and-check.js`: باحث يكتب من مصادر حقيقية، ومدقق يفتح المصادر ويراجع، ثلاث جولات بحد أقصى. المدخل `topic`. يشتغل في Claude Code. بدونه نفّذ نفس الخطوات بأداة Agent.
- إذا أدوات البلوقن ما ظهرت في المحادثة (الجوال والويب)، شغّلها من الشل: `node ../../../plugins/learning/study-brief/mcp/call_tool.mjs <tool> '<json>'`.

## On Codex and Gemini CLI

This skill comes from the `study-brief` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/study-brief/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/study-brief/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
