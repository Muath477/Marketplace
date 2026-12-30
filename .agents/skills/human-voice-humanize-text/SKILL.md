---
name: human-voice-humanize-text
description: "Rewrites stiff or translated text into natural writing. Use for: حسّن الأسلوب, أعد الصياغة, خلّه بشري, humanize, rewrite naturally."
---

# Humanize Text

يحوّل أي مسودة جامدة إلى كتابة بشرية طبيعية بالإيجاب، مع فحص آلي وتقييم ذاتي من 50.

## خطوات العمل

1. **شخّص المسودة بالـ MCP:** شغّل **`voice_ai_tell_lint`** و**`voice_readability_check`** لاكتشاف العبارات المعلبة، واقتران `تم + من قبل` أو `تم` قبل المضارع، وتكديس `قام بـ`، وانخفاض التباين الإيقاعي (`sentence_length_std`).
2. **أعد الصياغة بالإيجاب حسب `core-instructions.md`:**
   - قدّم الزبدة في السطر الأول مع الحفاظ على كامل الحقائق والأرقام.
   - حوّل المصادر المكدّسة إلى أفعال مباشرة نشطة.
   - طابق `style_dials` وأمثلة `voice-dna.json` إن وُجدت.
   - اكتب بتوصية واضحة وإيقاع متباين الجمل.
3. **التقييم الذاتي من 50 (`voice_scorecard`):** قيّم المحاور الخمسة (`directness`, `natural_arabic`, `rhythm_burstiness`, `voice_fit`, `clarity_density`) عبر `voice_scorecard`. إذا كانت النتيجة **أقل من 35/50 (`rewrite`)**، أعد كتابة المحاور الأضعف ثم أعد الفحص بـ `voice_ai_tell_lint` قبل التسليم.

## On Codex and Gemini CLI

This skill comes from the `human-voice` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/human-voice/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/human-voice/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
