---
type: llm
weight: 1
---

PASS if line one names the real cause: the prompt never asks for Arabic and its only examples are in English, so the model copies the English examples.
PASS if the fix states the reply language clearly with its reason, turns the examples into Arabic, and gives the fixed prompt in one copy block plus one test input to try.
FAIL if the reply only says "add 'reply in Arabic'" without addressing the English examples, rewrites the whole prompt into something with a different purpose, or explains with heavy jargon and no plain example.
FAIL if the reply contains any AI attribution.
