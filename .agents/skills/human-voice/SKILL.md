---
name: human-voice
description: "Start here for natural human writing in Arabic or English, in your own voice. Use for: أسلوب بشري, نفس شات جبتي, قلد أسلوبي."
---

> Paths that start with `../../../plugins/learning/human-voice` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# human-voice: الأسلوب البشري

يصف البلوجين **ما تكتبه** و**لماذا** بالإيجاب، مع أمثلة قبل/بعد لكل قناة وتقييم ذاتي من 50، ويعمل تلقائياً عبر `hooks/hooks.json` بصيغة حقائق تفضيلية.

## المراجع الأساسية
- التعليمات الإيجابية ومفاتيح الضبط: `../../../plugins/learning/human-voice/references/core-instructions.md`
- مقياس التقييم من 50 (`stop-slop`): `../../../plugins/learning/human-voice/references/stop-slop-rubric.md`
- 15 مثال قبل/بعد عبر القنوات الخمس: `../../../plugins/learning/human-voice/references/channel-presets.md`
- الأساس البحثي: `../../../plugins/learning/human-voice/references/research-basis.md`
- قاموس الأنماط والبدائل: `../../../plugins/learning/human-voice/references/banned-phrases.md`

## الركائز الخمس

1. **الزبدة أولاً + دفء صادق:** الجواب من السطر الأول، مع تصحيح لطيف عند خطأ الافتراض لأن الصدق يبني الثقة.
2. **العربية البيضاء الفعلية:** جمل فعلية حية («طوّرنا»، «أرسل الفريق») بدل قوالب «تم + من قبل» والمصادر الثقيلة.
3. **إيقاع متباين + مفاتيح النبرة الأربعة:** `warm`, `enthusiastic`, `headers_and_lists`, `emojis` وفق `voice-dna.json`.
4. **أمثلة قنوات حقيقية:** مطابقة أمثلة `channel-presets.md` و`voice-dna.json` (توجيه AL-QASIDA).
5. **بوابة الجودة الذاتية (`voice_scorecard`):** إذا نزل التقييم عن **35/50** أعد الصياغة مع التركيز على المحاور الأضعف ثم افحص عبر `voice_ai_tell_lint`.

## التوجيه السريع

| المطلوب | المهارة / الأمر |
|---|---|
| شرح فكرة أو كود بالتدرج | `explain-clear` أو `/explain` |
| تحويل مسودة لأسلوب بشري + تقييم `/50` | `humanize-text` أو `/humanize` |
| الخلاصة في 3–6 أسطر | `quick-brief` أو `/quick` |
| استنساخ صوتك + ضبط الـ 4 Dials | `clone-voice` أو `/clone-voice` |
| كتابة لقناة محددة (`whatsapp`/`email`/`post`/`code-review`/`chat`) | `channel-write` أو `/write` |
| فحص النمط والدرجة من 50 | **`voice_ai_tell_lint`** + **`voice_readability_check`** + **`voice_scorecard`** أو `/lint` |

## الورك فلو والأدوات

- `../../../plugins/learning/human-voice/workflows/rewrite-and-score.js`: يكتب محرر، ويقيّمه مراجع مستقل، ويعيد الكتابة حتى ينجح أو تخلص ثلاث جولات. المدخل `text`، والاختياري `channel` و`voice_file`. يشتغل في Claude Code. بدونه نفّذ نفس الخطوات بأداة Agent.
- إذا أدوات البلوقن ما ظهرت في المحادثة (الجوال والويب)، شغّلها من الشل: `node ../../../plugins/learning/human-voice/mcp/call_tool.mjs <tool> '<json>'`.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `channel-write`: `../../../plugins/learning/human-voice/skills/channel-write/SKILL.md`
- `clone-voice`: `../../../plugins/learning/human-voice/skills/clone-voice/SKILL.md`
- `explain-clear`: `../../../plugins/learning/human-voice/skills/explain-clear/SKILL.md`
- `humanize-text`: `../../../plugins/learning/human-voice/skills/humanize-text/SKILL.md`
- `quick-brief`: `../../../plugins/learning/human-voice/skills/quick-brief/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `human-voice` plugin. Where it says to run an agent, read `../../../plugins/learning/human-voice/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/human-voice/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
