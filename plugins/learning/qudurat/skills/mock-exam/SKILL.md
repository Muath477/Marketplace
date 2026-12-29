---
name: mock-exam
description: "A timed practice test by section, then a per-section score and the mistakes to review. Use for: اختبار تجريبي, محاكاة, mock exam."
---

# Mock exam

1. Take the section count and time from `references/exam-formats.md`, marked as approximate. If the reference lacks a number, ask the student for their official test guide; never fill it in.
2. Build the sections from checked original questions (`qudurat:qudurat-practice-set` when the Workflow tool exists).
3. Give one section at a time; the student answers all, then sees results.
4. Run `qudurat_mock_score`. Show the weakest sections and add every wrong question to review.
