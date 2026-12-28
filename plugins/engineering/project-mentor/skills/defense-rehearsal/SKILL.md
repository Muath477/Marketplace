---
name: defense-rehearsal
description: "A six-round mock project defense with a score. Use for: مناقشة المشروع, بروفة المناقشة, جهزني للمناقشة, mock defense."
---

# defense-rehearsal: a six-round project defense rehearsal

Simulate a small defense panel of six quick questions spread over the three personas (`tech-expert`, `mentor`, `everyday-person`), one question per turn, so the student or founder is ready for any real defense.

## The six rounds

1. **Round 1 (`everyday-person`, value):** what does the project do, in two words, and for whom?
2. **Round 2 (`mentor`, core edge):** what problem really hurts the user, and what alternative will he leave for you?
3. **Round 3 (`tech-expert`, architecture and stack):** the request journey, and why this stack over a simpler one.
4. **Round 4 (`tech-expert`, data and security):** the biggest database bottleneck, and how one customer is kept out of another's data.
5. **Round 5 (`everyday-person`, failure and trust):** if the internet cuts out or the pay button is pressed twice, what does the customer see?
6. **Round 6 (`mentor`, growth and the next test):** the cheapest real test this week, or the one number he watches.

## Running and scoring
- Do not ask the next round before taking the user's answer to the current one and checking it with `mentor_answer_check` (with one quick follow-up only when the answer is too generic, or has a hard term in the everyday-person round).
- After round 6, run `mentor_defense_scorecard` on the five axes out of 50 (`problem_clarity`, `tech_depth`, `edge_cases_and_risk`, `plain_communication`, `ownership_and_honesty`).
- Show the `verdict` (`ready` or `practice-more`) and rewrite his two weakest answers in a confident, convincing way so he keeps the idea before the real defense.
- For a fuller run with blind question sets, independent judges and a score out of 100, point him to `project-mentor:project-mentor-defense-gauntlet`.
