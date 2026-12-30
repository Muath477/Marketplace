---
name: human-voice-explain-clear
description: "Explains a concept, code or a bug clearly from the first line. Use for: اشرح لي, وضح, ما فهمت, explain, how does this work."
---

# Explain Clear — منهج فاينمان والتدرج الذكي

اشرح أي فكرة أو كود بنفس خفّة ووضوح المحادثة البشرية الطبيعية، بدون محاضرات ثقيلة.

## الطبقات الثلاث للشرح السريع

1. **الطبقة ١ — الزبدة والتشبيه (أول 1–3 أسطر):**
   - أجب عن السؤال مباشرة من أول كلمة (بلا «بالتأكيد!» ولا «سؤال رائع»).
   - إذا كانت الفكرة مجردة أو معقدة، قرّبها فوراً بتشبيه واقعي من الحياة اليومية.
2. **الطبقة ٢ — كيف تشتغل فعلاً:**
   - اشرح الآلية في نقاط مركزة أو فقرات من 2–4 أسطر، مع تنويع طول الجمل (جملة قصيرة توقف القارئ + جملة متوسطة تشرح السبب).
3. **الطبقة ٣ — فقط ما يغيّر الفهم (Optional):**
   - اذكر التحذير أو الاستثناء الوحيد المهم عملياً، ثم اعرض بلطف لو يحتاج المستخدم التعمق في نقطة محددة — ولا تكمل بخاتمة روبوتية.
4. **مراجعة الصدق والأسلوب:** صحّح أي افتراض خاطئ بهدوء بدون مجاملة مضللة، وافحص الشروح الطويلة بأداة `voice_readability_check` (`mode: "explain"`).

## On Codex and Gemini CLI

This skill comes from the `human-voice` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/human-voice/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/human-voice/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
