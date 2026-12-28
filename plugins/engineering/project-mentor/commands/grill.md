---
description: "Get hard technical questions."
argument-hint: "[optional project focus or repo path]"
---

Use the `tech-grill` skill to interrogate the user technically about `$ARGUMENTS`.

Rules:
1. Ground questions in actual repo files/stack when available; otherwise start from their stated stack.
2. Ask ONE sharp technical question at a time via `mentor_question_bank` (`persona: "tech-expert"`).
3. Run `mentor_answer_check` after each reply to push past buzzwords into numbers, edge cases, and real trade-offs.
