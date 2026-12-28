---
description: "Research and explain a study topic."
argument-hint: "[scientific topic, theorem, or question]"
---

Use the `study-brief` skill to research and explain `$ARGUMENTS` with zero fluff.

Steps:
1. Call `study_source_plan` first to set the word budget and focused search queries.
2. Search authoritative sources (textbooks, university notes, peer-reviewed papers, or official specs) and verify definitions, units, and formulas.
3. Deliver using the 5-part blueprint (`الزبدة العلمية`, `كيف تشتغل (الآلية / القانون)`, `مثال تطبيقي محلول`, `فخاخ الاختبار والمتشابهات`, `المصادر الموثقة`).
4. Run `study_fluff_scan` and `study_quality_scorecard`, tightening any axis below 7 or score below 35.
