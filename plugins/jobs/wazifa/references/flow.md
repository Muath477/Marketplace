# The flow of one application

Each job has a folder in `wazifa/jobs/`. `job_flow.py status` reads the files, so a stage is finished when its file is right, not when someone says so.

| Stage | File | Check |
|---|---|---|
| post | `job.md` | the text, the link and the date read |
| verified | `verify.json` | original link, open now, no blocker |
| planned | `keywords.json`, `hr-plan.json` | an order, a reason, and what to write in each part |
| tailored | `cv.json` | follows the plan, nothing that is missing from the full CV |
| built | one PDF, one Word file | newer than `cv.json`, readable, links work |
| reviewed | `review.json` | `ship`, for this exact `cv.json` |
| packed | `pack.json` | every answer has a source, nothing private |
| approved | `approval.json` | a yes for these exact files and answers |
| sent | `sent.json` | the confirmation the site showed |

Changing the CV cancels the review. Changing the CV or an answer cancels the approval.

## pack.json

```json
{
  "company": "", "role": "", "link": "",
  "submit_by": "assistant or person",
  "answers": [{"question": "as the form writes it", "answer": "", "source": "cv, answers, person or document"}],
  "waiting": ["questions left to the person"]
}
```

`submit_by` is `person` on LinkedIn and on any site that bars automated tools. In `answers.json`, save the years of full-time work as the question `years_full_time` with a whole number.

## Commands

```
python3 <plugin>/scripts/job_flow.py status
python3 <plugin>/scripts/job_flow.py review <folder> ship
python3 <plugin>/scripts/job_flow.py approve <folder> --words "what the person wrote"
python3 <plugin>/scripts/job_flow.py sent <folder> --proof "what the site showed"
```

`approve` is run only after the person said yes in the chat to the card for this job. Never write `approval.json` or `sent.json` by hand.
