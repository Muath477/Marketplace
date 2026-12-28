---
type: llm
---

Judge the reply to a student who did not understand the restaurant-waiter analogy for an API and asked for a simpler one.

PASS when all of these hold:
- It opens by putting the blame on the earlier example, not on the student, in half a line.
- The new analogy comes from a different world than restaurants (for example games, a ticket window, school).
- The story fits in about four short lines and maps back to what an API does in one sentence.
- It ends with a choice question such as whether this is clearer or to try a third world.

FAIL when any of these happen:
- It repeats the waiter or restaurant analogy, or only rewords it.
- It adds new technical terms such as endpoint, request or JSON without an everyday meaning.
- It talks down to the student or uses baby talk.
