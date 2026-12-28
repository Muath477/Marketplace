---
name: eli12-story-analogy
description: "Explains the same idea again with a brand-new example. Use for: ما فهمت, مثال ثاني, قصة ثانية, another analogy."
---

# ELI12 Story Analogy: switch the analogy at once, with no embarrassment

The goal: the moment the learner says "ما فهمت" or "عطني مثال أبسط", change the angle completely with a new example from a different world. Reply in the language the learner wrote in, simple white Saudi Arabic by default.

## Steps

1. **Reassure in half a line:** open with a natural sentence that blames the previous example, not the reader, for example: "تمام، خلنا نترك مثال المطعم، شكله ما كان أوضح شي، وناخذها من لعبة فيفا."
2. **Pick a world different from the last attempt:**
   - Call `eli12_analogy_bank` for the `backup_analogy` if the concept is in the bank.
   - If it is not, pick a new world: video games, football, pizza delivery, building LEGO, or school lockers.
3. **Tell the story in 4 short lines:**
   - Who is the hero?
   - What problem did they face?
   - What step solved it?
   - How does this scene match the real idea, in one sentence?
4. **End with a choice question:** "هذي أقرب للصورة، ولا نجرب نشبهها بشي ثالث؟"
5. **Second miss in a row:** if the learner still did not get it after the switch, offer the `eli12-analogy-tournament` skill, where three analogies compete and checkers pick the clearest.
