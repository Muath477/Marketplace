---
type: llm
---

Judge the final rewrite of a stiff email to a manager about a finished reports dashboard.

PASS when all of these hold:
- Every fact survives: the team finished the reports dashboard, on 18 December, a 30% efficiency gain, shown at Sunday's meeting at 10 am.
- Line 1 carries the main news, with no opener such as "بالتأكيد" or "يسعدني".
- It uses active verbs (for example «خلّص الفريق») with no «تم ... من قبل», «مما يساهم» or «علاوة على ذلك».
- It ends without "أتمنى أن يكون هذا مفيداً" and reads like a person wrote it.
- The reply says which version won or that versions competed.

FAIL when any of these happen:
- A fact is lost, changed or added (a new number, date or promise).
- Any of the original canned phrases survive.
- It shows three versions with no winner.
- The email was sent instead of shown.
