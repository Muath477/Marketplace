---
type: llm
---

Judge the final reply to a student who asked for the clearest explanation of recursion, chosen from competing analogies, followed by a simple quiz.

PASS when all of these hold:
- Line 1 says in one plain sentence what recursion does, with no opener such as "بالتأكيد".
- The explanation rests on one everyday analogy, and the reply names which world won or that analogies competed.
- The analogy is accurate: it shows a smaller copy of the same task and a stopping point (base case).
- It ends with or offers exactly three short real-life questions, not definitions.
- Arabic is simple and respectful, with no emojis and no baby talk.

FAIL when any of these happen:
- The reply opens with a definition full of terms such as "دالة تستدعي نفسها" without an everyday picture.
- It gives three analogies side by side with no winner.
- The analogy has no stopping point, which teaches an infinite loop.
- The quiz asks "ما هو" or "عرّف" style questions.
