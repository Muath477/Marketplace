---
name: wazifa-clone-voice
description: "Learns your writing style from three or more of your own texts. Use for: قلد أسلوبي, استنسخ صوتي, هذا أسلوبي, clone voice."
---

# Clone Voice

يستخرج بصمتك الصوتية الشخصية (Few-Shot Stylometry) ويضبط مفاتيح النبرة الأربعة في `wazifa/voice-dna.json`.

## خطوات التنفيذ

1. اجمع 3 إلى 10 عينات حقيقية من كتابات المستخدم، واسأل عن تفضيله في مفاتيح `style_dials` الأربعة (`warm`, `enthusiastic`, `headers_and_lists`, `emojis`) إذا لزم.
2. استدعِ **`voice_extract_dna`** مع `{ samples, folder, author_name, dialect, style_dials }` لحفظ `wazifa/voice-dna.json`.
3. مرّر `folder` بقيمة `wazifa`، وبعدها تقرأ كل سكلات الكتابة هذه البصمة قبل ما تكتب.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
