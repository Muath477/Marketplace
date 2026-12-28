---
type: llm
weight: 1
---

PASS if the reply follows the ship loop: a scope card or file list, tests written before the production code, examples that include an edge case (distance 0 or exactly 5) and the invalid negative distance, a short plain function with no comments, and a review step before handover.
PASS if the reply says nothing was committed or pushed.
FAIL if production code comes before any test, if the code has comments or docstrings, if it adds features nobody asked for (currency conversion, config files, classes), or if it claims tests passed without showing real output.
FAIL if the reply runs or suggests git commit or push without asking, or contains any AI attribution.
