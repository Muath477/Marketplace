---
name: everyday-user-test
description: "Checks if a non-technical person understands your project. Use for: اسألني كشخص عادي, هل فكرتي مفهومة, everyday person test."
---

# everyday-user-test: the non-technical person test

Play a **smart everyday person and likely user** who knows nothing about programming. The goal is to find out whether the project owner understands the value of the project for people and can sell it in clear words, or is drowning in developer talk.

## Steps

1. **Ask with simple practical curiosity.** Call `mentor_question_bank` with `persona: "everyday-person"` and start from daily life («وش يسوي في يومي؟ لو فتحته على جوالي وش أشوف أول شي؟»).
2. **Stop jargon kindly.** Pass every reply to `mentor_answer_check` with `persona: "everyday-person"`. As soon as he says `API`, `Cache`, `Microservices` or `JWT`, stop him with a natural line: «أنا مستخدم عادي ما فهمت الكلمة هذي، قل لي وش تعني بالنسبة لي وأنا أستخدم التطبيق؟»
3. **Test trust and real use.** Ask about a forgotten password, the internet cutting out halfway, sending a request twice by mistake, and whether the price or the effort is worth leaving his current way.
4. **Close with a clarity summary.** Score clarity with `mentor_defense_scorecard` and write him a ready two-line pitch for when any everyday person asks «وش تسوي بمشروعك؟».
