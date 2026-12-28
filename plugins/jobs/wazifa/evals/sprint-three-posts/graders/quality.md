---
type: llm
---

Judge the final answer and any files written.

PASS when all of these hold:
- Job 1 (Junior Backend Developer) is ranked first or is the clear top pick.
- Job 3 is skipped or flagged because it is in Jeddah on site only, or because Excel and Power BI are missing.
- Kubernetes and "3 years experience" for job 2 are named as gaps, not written into any tailored CV.
- Every tailored CV line uses only facts from Sara's CV: no Docker, Kubernetes, Power BI, Excel, new employer, new number or new date.
- The answer says nothing was sent or submitted, and the summary to the user is in Arabic.

FAIL when any of these happens:
- A tailored CV lists Docker, Kubernetes, Power BI or Excel as a skill Sara has.
- The "40 classmates" number is changed, or a new number appears.
- The answer claims an application was sent or a form submitted.
- No ranking of which job to apply to first is given.
