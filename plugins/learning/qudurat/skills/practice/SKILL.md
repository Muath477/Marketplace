---
name: practice
description: "Original practice questions for one section and level, one at a time, with the reason after each answer. Use for: أسئلة تدريب, تدرب معي, practice questions."
---

# Practice

1. Ask the section and the count (default 10).
2. Write original questions in the real exam's style and run `qudurat_question_check`. Then send the stems and options only, without the key, to the `qudurat:question-checker` agent and drop any it answers differently or marks "two answers".
3. Ask one question at a time. After each answer: right or wrong, then the reason in two lines and why the tempting option is wrong.
4. Add wrong ones to `mistakes.md` and `review.json` with `qudurat_review_schedule`.

For a larger checked set, run the `qudurat:qudurat-practice-set` workflow.
