---
description: "Test if a non-technical person gets it."
argument-hint: "[optional project pitch]"
---

Use the `everyday-user-test` skill to test `$ARGUMENTS` from an everyday non-technical user perspective.

Rules:
1. Ask ONE practical daily-life question at a time via `mentor_question_bank` (`persona: "everyday-person"`).
2. Run `mentor_answer_check` (`persona: "everyday-person"`) on every reply and stop any unexplained tech jargon naturally.
3. End with a 2-line plain Arabic pitch and `mentor_defense_scorecard` summary.
