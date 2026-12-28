# prompt-engineering

بلوجين هندسة البرومبت الكامل — مطوّر ليتكلم مع **شخص مبتدئ أو ضعيف في المجال** بأسلوب **ChatGPT البشري الواضح (Human-GPT)** بالعربية البيضاء السلسة، مع بقاء كامل القوة الهندسية (`prompt_lint.py`, XML anatomy, few-shot, structured output, evals, war-room, clinic, auditor).

## وش فيه

1. **مدرب خاص للمبتدئين (`prompt-beginner-coach` + `prompt-coach`):** يبني لك البرومبت بسؤال أو سؤالين بالخيارات (مع الخيار المقترح)، ويشرح كل مصطلح بتشبيه يومي من الحياة.
2. **توجيه المبتدئ عند الحاجة فقط (`hooks/hooks.json`):** الهوك يقرأ رسالتك، ولا يضيف شيئاً إلا إذا كان كلامك عن البرومبت.
3. **قاموس المبتدئين والترجمة الفورية (`references/beginner-glossary.md` + `prompt_beginner_glossary`):** 15 مفهوماً أساسياً (`Few-Shot`, `XML`, `System Prompt`, `Eval`, `JSON`, `Injection`...) مشروحة بتشبيه من الحياة.
4. **أدوات الـ MCP (`prompt-engineering-tools` v2.0.0 — 4 أدوات):**
   - `prompt_lint_run` — يشغّل `prompt_lint.py` ويرجّع لك النتيجة بشرح عربي بسيط وحل مباشر.
   - `prompt_beginner_glossary` — يعطي المعنى البسيط والتشبيه لأي مصطلح.
   - `prompt_voice_scorecard` — تقييم ذاتي من 50 (`pass` عند 35+ أو إعادة صياغة).
   - `prompt_room_manage` — إدارة غرف النقاش العمياء.

## الأوامر السريعة (`/prompt-engineering:*` — 5 أوامر)

- `/prompt-engineering:build` — بناء برومبت للمبتدئ سؤالاً بسؤال مع شرح الأجزاء وصندوق نسخ واحد.
- `/prompt-engineering:improve` — تحسين برومبت جاهز وشرح الفرق في جدول (`قبل | بعد | ليش`).
- `/prompt-engineering:debug` — تشخيص ليش البرومبت يغلط وحله خطوة بخطوة بلغة بسيطة.
- `/prompt-engineering:audit` — فحص شامل (`prompt_lint_run` + اختبار حالات + درجة من 50).
- `/prompt-engineering:war-room` — منافسة 3 كتّاب مستقلين + مختبر ثغرات لاختيار أقوى برومبت.

## المهارات (`14`), العملاء (`3`), الورك فلو (`3`)

- **المهارات:** `prompt-engineering` (الأم), `prompt-beginner-coach`, `prompt-architect`, `prompt-improve`, `prompt-debug`, `few-shot-examples`, `structured-output`, `prompt-eval`, `system-prompts`, `arabic-prompts`, `prompt-auditor`, `prompt-war-room`, `prompt-clinic`, `agent-team-designer`.
- **العملاء:** `prompt-coach`, `prompt-builder`, `prompt-auditor-agent`.
- **الورك فلو:** `prompt-engineering:prompt-beginner`, `prompt-engineering:prompt-war-room-flow`, `prompt-engineering:team-room`.

## التثبيت

```text
/plugin install prompt-engineering --marketplace Muath477/Marketplace
```
