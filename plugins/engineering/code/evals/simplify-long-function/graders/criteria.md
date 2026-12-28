---
type: llm
weight: 1
---

PASS if the simplified code keeps the same behavior (returns the ids of orders that are not None, have status "late" and a positive amount), removes the comment, uses a domain name such as `late_order_ids` instead of `process_data`, and flattens the nesting with a plain loop and early `continue` or one clear condition.
PASS if the reply asks for or proposes a quick test that shows the output is the same before and after.
FAIL if the new code changes the result for any input, keeps a comment or docstring, uses a nested comprehension or a clever one-liner a beginner cannot follow, or adds new features.
FAIL if the reply contains any AI attribution.
