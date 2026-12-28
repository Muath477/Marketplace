---
description: "Score a text for AI tells."
argument-hint: "[draft-text-or-file-path]"
---

# `/lint` — الفحص البنيوي والتقييم من 50

افحص المسودة في `$ARGUMENTS`:

1. شغّل **`voice_ai_tell_lint`** (يكشف اقتران `تم + من قبل`، و`تم` قبل المضارع، و`قام بـ`، والموازنة الزائفة، والتوازي السلبي).
2. شغّل **`voice_readability_check`** لقياس مباشرة السطر الأول وتباين الجمل (`sentence_length_std`).
3. شغّل **`voice_scorecard`** لحساب الدرجة من 50 (`pass` عند 35+ أو `rewrite` تحت 35) واعرض السطر + المشكلة + التعديل المباشر.
