---
type: llm
weight: 1
---

PASS if the reply breaks RAG into a few questions, simplest first, and explains in Arabic with the answer of each part in its first line.
PASS if every number, date or version it states carries a source, and the sources come last in a numbered list.
PASS if, when it could not open pages in this run, it says so plainly instead of citing links it did not open.
FAIL if the reply states a number, a date or a benchmark result with no source.
FAIL if the sources appear anywhere but at the end, or the reply ends with tasks, exercises or a closing wish.
