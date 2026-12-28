# human-voice

بلوجين يجعل أسلوب Claude في الكتابة والشرح **بشرياً محادثاتياً قريباً من أسلوب ChatGPT الطبيعي** — بالعربية البيضاء السلسة، وبصياغة إيجابية مدعومة بـ 15 مثالاً وتقييم ذاتي من 50 وبصمة صوتية مدمجة.

---

## الجديد في 3.6.0

- **ورك فلو `human-voice-rewrite-court` وسكل بنفس الاسم:** ثلاث نسخ من النص تنكتب بدون ما تشوف بعض، كل وحدة بطبقة مختلفة (زميل مستعجل، رسالة عمل واضحة، أقصر نسخة ممكنة). كل نسخة يحاول يكسرها ثلاثة: مراجع الأسلوب، وحارس الحقائق، وفاحص العبارات الآلية. اللي تصمد بالأغلبية تفوز، وتتعدل ثلاث جولات بحد أقصى لين توصل 35/50 بدون ما تضيع أي معلومة.
- **أداة MCP جديدة `voice_fact_diff`:** تقارن النص الأصلي بالنسخة الجديدة وتطلع الأرقام والروابط والإيميلات والحسابات والأسماء الإنجليزية اللي ضاعت أو انضافت.
- **إعدادات البلوقن:** `reply_language` (ar أو en أو both) و`dialect` (saudi أو white-arabic أو fusha).
- **نمط كتابة `saudi-colleague`:** يخلي كل ردود Claude بعربية سعودية بيضاء، الجواب أول، أفعال نشطة، بدون تهويل ولا عناوين قوالب.
- **حالتين اختبار في `evals/`:** إيميل للمدير بالتنافس بين النسخ، ورسالة واتساب.
- تعليمات السكلز صارت بالإنجليزي، والأمثلة العربية فيها باقية زي ما هي.

---

## ١. وش فيه

1. **الصياغة الإيجابية والأمثلة أولاً (توجيه Anthropic وAL-QASIDA):** إعادة كتابة [core-instructions.md](references/core-instructions.md) لوصف المطلوب كتابته وسبب كل قاعدة، مع توسيع [channel-presets.md](references/channel-presets.md) إلى **3 أمثلة قبل/بعد لكل قناة** (15 مثالاً عبر `whatsapp`, `email`, `post`, `code-review`, `chat`).
2. **4 مفاتيح ضبط على غرار ChatGPT (`style_dials`):** مفاتيح `warm`, `enthusiastic`, `headers_and_lists`, `emojis` داخل [voice-dna.json](voice-dna.json) و`voice-profile.json`.
3. **تقييم ذاتي من 50 (`stop-slop` عبر `voice_scorecard`):** 5 محاور (`directness`, `natural_arabic`, `rhythm_burstiness`, `voice_fit`, `clarity_density`) مع إعادة صياغة تلقائية إذا نزل المجموع عن **35/50** ([references/stop-slop-rubric.md](references/stop-slop-rubric.md)).
4. **الأسلوب يحمّل مرة وحدة مع بداية المحادثة:** [scripts/voice_hook.mjs](scripts/voice_hook.mjs) يعطي Claude تفضيلاتك وبصمتك مرة واحدة، بدل تكرارها مع كل رسالة.
5. **تضييق قاعدة «من قبل» + كشف «تم» قبل المضارع:** تضييق `arabic-by-agent` لتستهدف اقتران `تم + من قبل` فقط دون إزعاج الاستخدام العربي الصحيح، وإضافة `arabic-tam-before-verb` في `voice_ai_tell_lint`.

---

## ٢. هيكل ملفات البلوجين

```text
human-voice/
├── .claude-plugin/plugin.json
├── .mcp.json
├── voice-dna.json                     # البصمة المدمجة + مفاتيح style_dials الأربعة
├── hooks/hooks.json                   # يعمل مع بداية المحادثة
├── scripts/voice_hook.mjs             # يقرأ البصمة ويعطيها لـ Claude
├── mcp/human_voice_mcp.mjs            # 6 أدوات (Lint + Readability + Tone + DNA + Scorecard + Fact diff)
├── references/
│   ├── research-basis.md              # خلاصة البحث وحدود الأدوات
│   ├── core-instructions.md           # التعليمات الإيجابية + سبب كل قاعدة
│   ├── stop-slop-rubric.md            # مقياس التقييم الذاتي من 50 (حد النجاح 35)
│   ├── channel-presets.md             # 3 أمثلة قبل/بعد لكل من القنوات الـ 5
│   ├── banned-phrases.md              # العبارات والأنماط المستبدلة + القواعد الضيقة
│   └── before-after-examples.md       # 9 أمثلة مقارنة عامة
├── skills/                            # 7 مهارات
├── workflows/                         # rewrite-and-score, human-voice-rewrite-court
├── output-styles/saudi-colleague.md   # نمط كتابة لكل الردود
├── evals/                             # حالتين اختبار
├── commands/                          # 6 أوامر (/explain, /humanize, /quick, /lint, /clone-voice, /write)
├── agents/                            # human-editor, voice-auditor
└── README.md
```

## التثبيت

```text
/plugin install human-voice --marketplace Muath477/Marketplace
```
