# prompt-engineering

بلوجين هندسة البرومبت الكامل — مطوّر ليتكلم مع **شخص مبتدئ أو ضعيف في المجال** بأسلوب **ChatGPT البشري الواضح (Human-GPT)** بالعربية البيضاء السلسة، مع بقاء كامل القوة الهندسية (`prompt_lint.py`, XML anatomy, few-shot, structured output, evals, war-room, clinic, auditor).

## الجديد في 2.3.0

- **بطولة البرومبت (`prompt-tournament`):** ورك فلو ومهارة. ثلاث مسودات مستقلة بثلاث طرق مختلفة، حالات اختبار تنكتب تلقائياً، مهاجمين يحاولون يكسرون كل مسودة، ثلاث حكام لكل مسودة والقرار بالأغلبية، ثم تحسين للفائز ثلاث جولات بالكثير، وتقرير اختبار في الآخر.
- **أداتين جديدتين في الـ MCP:** `prompt_scoreboard` يرتب المسودات حسب نسبة النجاح وعدد الهجمات اللي نجحت، و`prompt_test_coverage` يتأكد إن حالات الاختبار تغطي العادي والطرفي والفاضي والعربي والحقن والصيغة.
- **إعدادات (`userConfig`):** لغة الرد (`ar` أو `en` أو `both`) ومستوى الشرح (`beginner` أو `expert`). في وضع `expert` يسكت الهوك ويختصر الشرح.
- مهارة الدخول ومهارة مدرب المبتدئين صارت تعليماتها بالإنجليزي، بنفس المعنى.
- حالتين اختبار (`evals/`).

## وش فيه

1. **مدرب خاص للمبتدئين (`prompt-beginner-coach` + `prompt-coach`):** يبني لك البرومبت بسؤال أو سؤالين بالخيارات (مع الخيار المقترح)، ويشرح كل مصطلح بتشبيه يومي من الحياة.
2. **توجيه المبتدئ عند الحاجة فقط (`hooks/hooks.json`):** الهوك يقرأ رسالتك، ولا يضيف شيئاً إلا إذا كان كلامك عن البرومبت.
3. **قاموس المبتدئين والترجمة الفورية (`references/beginner-glossary.md` + `prompt_beginner_glossary`):** 15 مفهوماً أساسياً (`Few-Shot`, `XML`, `System Prompt`, `Eval`, `JSON`, `Injection`...) مشروحة بتشبيه من الحياة.
4. **أدوات الـ MCP (`prompt-engineering-tools` — 6 أدوات):**
   - `prompt_lint_run` — يشغّل `prompt_lint.py` ويرجّع لك النتيجة بشرح عربي بسيط وحل مباشر.
   - `prompt_beginner_glossary` — يعطي المعنى البسيط والتشبيه لأي مصطلح.
   - `prompt_voice_scorecard` — تقييم ذاتي من 50 (`pass` عند 35+ أو إعادة صياغة).
   - `prompt_room_manage` — إدارة غرف النقاش العمياء.
   - `prompt_scoreboard` — ترتيب المسودات المتنافسة من نتائج الاختبار.
   - `prompt_test_coverage` — فحص تغطية حالات الاختبار.

## الأوامر السريعة (`/prompt-engineering:*` — 5 أوامر)

- `/prompt-engineering:build` — بناء برومبت للمبتدئ سؤالاً بسؤال مع شرح الأجزاء وصندوق نسخ واحد.
- `/prompt-engineering:improve` — تحسين برومبت جاهز وشرح الفرق في جدول (`قبل | بعد | ليش`).
- `/prompt-engineering:debug` — تشخيص ليش البرومبت يغلط وحله خطوة بخطوة بلغة بسيطة.
- `/prompt-engineering:audit` — فحص شامل (`prompt_lint_run` + اختبار حالات + درجة من 50).
- `/prompt-engineering:war-room` — منافسة 3 كتّاب مستقلين + مختبر ثغرات لاختيار أقوى برومبت.

## المهارات (`15`), العملاء (`3`), الورك فلو (`4`)

- **المهارات:** `prompt-engineering` (الأم), `prompt-beginner-coach`, `prompt-architect`, `prompt-improve`, `prompt-debug`, `few-shot-examples`, `structured-output`, `prompt-eval`, `system-prompts`, `arabic-prompts`, `prompt-auditor`, `prompt-war-room`, `prompt-tournament`, `prompt-clinic`, `agent-team-designer`.
- **العملاء:** `prompt-coach`, `prompt-builder`, `prompt-auditor-agent`.
- **الورك فلو:** `prompt-engineering:prompt-tournament`, `prompt-engineering:prompt-beginner`, `prompt-engineering:prompt-war-room-flow`, `prompt-engineering:team-room`.

## التثبيت

```text
/plugin install prompt-engineering --marketplace Muath477/Marketplace
```
