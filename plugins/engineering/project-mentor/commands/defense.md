---
description: "Run a mock project defense."
argument-hint: "[optional project name or pitch]"
---

Use the `defense-rehearsal` skill to run a 6-round mock defense on `$ARGUMENTS`.

Rules:
1. Alternate one question per round across `everyday-person`, `mentor`, and `tech-expert` covering all 6 project pillars.
2. Check each reply with `mentor_answer_check` before moving on.
3. Finish with `mentor_defense_scorecard` (`/50`), `ready` or `practice-more` verdict, and concrete improved wording for the weakest 2 answers.
