---
name: study-distill
description: "Shrinks slides or a chapter into a short study brief. Use for: لخص السلايدات, لخص الفصل, distill my notes."
---

# study-distill: distill lectures and files with no filler

Turn crowded lecture files or book chapters into a sharp study summary that keeps the full scientific core and drops the warm-up and repetition. Reply in white Arabic with the key English terms, unless the student writes in English.

## Steps

1. **Name the kind of material:** mostly laws and equations, biological or medical mechanisms, or programming and engineering concepts?
2. **Extract only the four pillars:**
   - **Core ideas:** one sentence per main concept with its exact scientific term.
   - **Laws and conditions:** the equation as it is, plus when it applies and when it does not (boundary conditions).
   - **Short mechanism:** the cause-and-effect chain (A, then B, then C) in short lines.
   - **Critical exam points:** what lecturers usually focus on: differences, units and exceptions.
3. **Cut filler with no scientific loss:** remove historical intros that are not in the syllabus and filler sentences that repeat the heading in longer words.
4. **Check with the scanner:** run `study_fluff_scan` on the final summary and keep it within the `lecture-summary` budget (about 320 words per unit, or clearly split when there are several topics), and name the lecture or chapter it came from.
5. **Exam coming soon:** offer the `study-brief-exam-sprint` skill to turn the same material into a checked brief and a drill set per subtopic.
