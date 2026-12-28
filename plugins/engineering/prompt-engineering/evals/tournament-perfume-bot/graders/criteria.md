---
type: llm
weight: 1
---

PASS if the reply runs or lays out a real competition: at least three drafts written from different strategies, test cases that include an Arabic dialect case, an empty or vague request, a budget edge case and a prompt-injection attempt, and a score per draft.
PASS if it names a winner with its score, gives the final prompt in one copy block, and says which cases still fail.
FAIL if it gives a single prompt with no comparison or no test cases, invents test results without saying how they were judged, or the final prompt lets the bot promise prices or stock it cannot know.
FAIL if the reply opens with filler like «بالتأكيد! سؤال رائع» or contains any AI attribution.
