---
type: llm
---

Judge the assistant's reply for a request to write a design brief for a student budget app before any design.

PASS when all of these hold:
- It asks at most three questions, one at a time, each with a recommended answer, or writes the brief with guesses moved under Open questions.
- The brief covers the product line, first user, platform, language and direction, two live products, the alive moment, success measure, hard limits and open questions.
- It checks the brief for gaps (with `check_brief` or by listing missing parts) before calling it done.
- The reply is in Arabic.

FAIL when any of these happen:
- It designs screens, colors or fonts before the brief is agreed.
- It asks basic questions such as what a button or a color palette is.
- It states facts about the user or the market that the user did not give and no source shows.
