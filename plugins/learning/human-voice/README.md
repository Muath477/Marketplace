# human-voice

بلوجين يجعل أسلوب Claude في الكتابة والشرح **بشرياً محادثاتياً قريباً من أسلوب ChatGPT الطبيعي** — بالعربية البيضاء السلسة، وبصياغة إيجابية مدعومة بـ 15 مثالاً وتقييم ذاتي من 50 وبصمة صوتية مدمجة.

---

## ١. وش فيه

1. **الصياغة الإيجابية والأمثلة أولاً (توجيه Anthropic وAL-QASIDA):** إعادة كتابة [core-instructions.md](references/core-instructions.md) لوصف المطلوب كتابته وسبب كل قاعدة، مع توسيع [channel-presets.md](references/channel-presets.md) إلى **3 أمثلة قبل/بعد لكل قناة** (15 مثالاً عبر `whatsapp`, `email`, `post`, `code-review`, `chat`).
2. **4 مفاتيح ضبط على غرار ChatGPT (`style_dials`):** مفاتيح `warm`, `enthusiastic`, `headers_and_lists`, `emojis` داخل [voice-dna.json](voice-dna.json) و`voice-profile.json`.
3. **تقييم ذاتي من 50 (`stop-slop` عبر `voice_scorecard`):** 5 محاور (`directness`, `natural_arabic`, `rhythm_burstiness`, `voice_fit`, `clarity_density`) مع إعادة صياغة تلقائية إذا نزل المجموع عن **35/50** ([references/stop-slop-rubric.md](references/stop-slop-rubric.md)).
4. **الأسلوب يحمّل مرة وحدة مع بداية المحادثة:** [scripts/voice_hook.mjs](scripts/voice_hook.mjs) يعطي Claude تفضيلاتك وبصمتك مرة واحدة، بدل تكرارها مع كل رسالة.
5. **تضييق قاعدة «من قبل» + كشف «تم» قبل المضارع:** تضييق `arabic-by-agent` لتستهدف اقتران `تم + من قبل` فقط دون إزعاج الاستخدام العربي الصحيح، وإضافة `arabic-tam-before-verb` في `voice_ai_tell_lint`.

---

## ٢. هيكل ملفات البلوجين (27 ملفاً)

```text
human-voice/
├── .claude-plugin/plugin.json
├── .mcp.json
├── voice-dna.json                     # البصمة المدمجة + مفاتيح style_dials الأربعة
├── hooks/hooks.json                   # يعمل مع بداية المحادثة
├── scripts/voice_hook.mjs             # يقرأ البصمة ويعطيها لـ Claude
├── mcp/human_voice_mcp.mjs            # v3.3.0: 5 أدوات (Lint + Readability + Tone + DNA + Scorecard)
├── references/
│   ├── research-basis.md              # خلاصة البحث وحدود الأدوات
│   ├── core-instructions.md           # التعليمات الإيجابية + سبب كل قاعدة
│   ├── stop-slop-rubric.md            # مقياس التقييم الذاتي من 50 (حد النجاح 35)
│   ├── channel-presets.md             # 3 أمثلة قبل/بعد لكل من القنوات الـ 5
│   ├── banned-phrases.md              # العبارات والأنماط المستبدلة + القواعد الضيقة
│   └── before-after-examples.md       # 9 أمثلة مقارنة عامة
├── skills/                            # 6 مهارات
├── commands/                          # 6 أوامر (/explain, /humanize, /quick, /lint, /clone-voice, /write)
├── agents/                            # human-editor, voice-auditor
└── README.md
```

## التثبيت

```text
/plugin install human-voice --marketplace Muath477/Marketplace
```
