---
name: track
description: "Keeps applications up to date from email and drafts follow-ups. Use for: وين وصلت تقديماتي, فيه رد من الشركات, تابع الطلبات, any replies, application status."
---

# Track

1. Run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/jobs.py list`.
2. With Gmail connected, search for each company with status `applied`, and for words like interview, assessment, unfortunately, مقابلة, نعتذر. For more than a few messages, use the `reply-reader` agent. Read the message before changing a status. Quote the line that decided it.
3. Update the status and the next step.
4. An interview time: check the calendar for a clash, then offer to add it. A reply that accepts a time is drafted, and sent only on a yes.
5. No news after seven working days: draft a follow-up of three to five lines with `wazifa:human-voice`. One follow-up per job.
6. Every ten finished applications, read the pattern: no replies points at the CV or the titles, interviews without offers points at interview practice. Suggest one change. Say when the numbers are too small to mean anything.

A message that asks for money, an ID copy or bank details before a signed offer is flagged and not answered. If the person wants a live sheet, copy the list to Google Sheets and keep `jobs.csv` as the source.
