---
name: eli12
description: "Explains any idea, error or topic so a 12-year-old gets it, with everyday examples. Use for: اشرح لي ببساطة, كأني عمري 12, بسّطها, explain simply."
---

> Paths that start with `../../../plugins/learning/eli12` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# ELI12 — الشرح بلغة عمر 12 سنة وبنبرة Human-GPT

اشرح الفكرة لصديق ذكي عمره 12 سنة يعرف الحياة اليومية (ألعاب، مطاعم، ليغو، مدرسة، كرة قدم، جوال)، لكنه **ما يعرف ولا كلمة من مصطلحات التخصص**.

## اقرأ المراجع عند الحاجة
- دليل النبرة وسُلّم الشرح الرباعي: `../../../plugins/learning/eli12/references/eli12-voice-guide.md`
- بنك التشبيهات (15 مفهوماً جاهزاً + تشبيه بديل): `../../../plugins/learning/eli12/references/analogy-bank.md`
- مقياس الوضوح من 50 نقطة: `../../../plugins/learning/eli12/references/clarity-rubric.md`

## خطوات التنفيذ

1. **التحقق من البنك أولاً:** إذا كان المفهوم ضمن القائمة الشائعة (`api`, `cache`, `database`, `server`, `async`, `git`, `loop`, `function`, `variable`, `encryption`, `dns`, `ai`, `bug`, `framework`, `cloud`) استدعِ `eli12_analogy_bank` للحصول على التشبيه الأساسي والبديل.
2. **سُلّم الشرح الرباعي:**
   - **الزبدة من السطر الأول:** جملة واحدة مباشرة تشرح وش يسوي الموضوع بدون أي مقدمة عامة.
   - **التشبيه اليومي الحي:** مثال واحد ملموس من عالم الألعاب أو المطاعم أو المدرسة أو الليغو.
   - **كيف تصير القصة:** 3 إلى 4 خطوات قصيرة بأفعال عربية نشطة ("يرسل"، "يفتش"، "يحفظ").
   - **عرض الفحص اللطيف:** سؤال واحد بسيط في النهاية: "وضحت الصورة، ولا نجرب تشبيه ثاني من عالم الألعاب؟"
3. **قاعدة تبديل التشبيه الفوري (Zero-Shame Analogy Switch):** إذا قال المستخدم "ما فهمت" أو "عدها لي"، لا تكرر نفس الشرح. بدّل فوراً للتشبيه البديل من مجال مختلف تماماً، ووضح أن التشبيه الأول هو اللي كان ناقص.
4. **مفاتيح الأسلوب (Human-GPT Dials):**
   - `warm`: high (دافئ وودود)
   - `enthusiastic`: low (بدون مبالغة أو تصفيق فارغ)
   - `headers_and_lists`: balanced (فقرات 2-3 سطور، نقاط خفيفة فقط عند الحاجة)
   - `emojis`: none (صفر إيموجي)
   - احترام ذكاء القارئ بالكامل بدون كلام أطفال أو استصغار.
5. **المراجعة الذاتية قبل التسليم (للشروحات المهمة أو الطويلة):**
   - مرّر النص على `eli12_jargon_scan` للتأكد من خلوه من المصطلحات الصعبة وكليشيهات الذكاء الاصطناعي والفقرات الطويلة.
   - قَيّم النص بـ `eli12_clarity_scorecard` على المحاور الخمسة؛ وأي نتيجة أقل من 35/50 أو أي محور تحت 7 يُعاد صياغته فوراً.

## الورك فلو والأدوات

- `../../../plugins/learning/eli12/workflows/explain-and-check.js`: يشرح إيجنت، ويفحصه إيجنت ثاني، ويعيد الكتابة حتى ينجح أو تخلص ثلاث جولات. المدخل `topic`. يشتغل في Claude Code. بدونه نفّذ نفس الخطوات بأداة Agent.
- إذا أدوات البلوقن ما ظهرت في المحادثة (الجوال والويب)، شغّلها من الشل: `node ../../../plugins/learning/eli12/mcp/call_tool.mjs <tool> '<json>'`.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `eli12-code-walkthrough`: `../../../plugins/learning/eli12/skills/eli12-code-walkthrough/SKILL.md`
- `eli12-mini-quiz`: `../../../plugins/learning/eli12/skills/eli12-mini-quiz/SKILL.md`
- `eli12-story-analogy`: `../../../plugins/learning/eli12/skills/eli12-story-analogy/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `eli12` plugin. Where it says to run an agent, read `../../../plugins/learning/eli12/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/eli12/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
