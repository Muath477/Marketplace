---
description: "Shrink notes into a study brief."
argument-hint: "[file path or pasted lecture text]"
---

Use the `study-distill` skill to distill `$ARGUMENTS` without losing formulas, units, definitions, or exam traps.

Rules:
- Strip historical filler, repetitions, and empty intro/outro sentences.
- Keep exact scientific terminology with short Arabic glosses on first mention.
- Check the final draft with `study_fluff_scan` and cite the lecture/chapter source.
