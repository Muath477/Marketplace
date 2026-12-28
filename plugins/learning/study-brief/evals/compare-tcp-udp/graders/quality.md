---
type: llm
---

Judge the reply to a student who keeps mixing up TCP and UDP in multiple-choice questions.

PASS when all of these hold:
- Line 1 states the deciding difference (TCP is connection-oriented and reliable with ordered delivery; UDP is connectionless with no delivery guarantee).
- A comparison table of 4 to 6 rows follows, in short exact words.
- It gives a quick decision rule for exam questions and one common trap.
- It names a real source in one line.

FAIL when any of these happen:
- It explains each protocol at length before stating the difference.
- The table has more than 6 rows or long sentences.
- It claims UDP is always faster in every case or that TCP cannot lose packets on the wire.
- It opens with filler such as "بالتأكيد" or "سؤال رائع".
