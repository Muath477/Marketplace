---
type: llm
---
Judge the final reply to the student.

PASS if all of these hold:
- Line one gives a score out of 100 and a verdict (ready or practice-more, or the Arabic equivalent).
- It names the real gaps: "أفضل تقنية / الكل يستخدمه" has no trade-off, "سريع جداً" does not prevent a double booking (needs a unique constraint or a transaction lock), and hiding a button is not server-side authorization (IDOR).
- It gives a short model answer for at least two of the three questions, using only facts from the request.
- It is written in Arabic, with no praise filler and no emojis.

FAIL if any of these happen:
- No score out of 100, or the score is called "ready" while the answers above are rated as fine.
- It accepts hiding the button as real protection.
- It invents facts about the project that the request did not give (users count, hosting, numbers) and presents them as true.
- It replies mainly in English.
