---
name: inbox-triage
description: "Sorts pasted LinkedIn messages into recruiter, referral, peer, ask and spam or scam, then drafts only the replies worth sending. Use for: رتب رسايل لنكدإن, مين أرد عليه, هل هذي رسالة نصب, triage my LinkedIn inbox."
---

# Inbox triage

1. The person pastes the messages or screenshots. Never open their inbox with a browser.
2. Sort each message:

| Bucket | Sign | Action |
|---|---|---|
| RECRUITER | a real role, company and team | reply today; ask level, salary range and work place if missing |
| REFERRAL | someone at a target company answering or offering | thank, give the job link and the CV, keep it short |
| PEER | same field, something real to say | reply this week |
| ASK | wants advice or time | reply if it is small and clear, decline kindly if not |
| SPAM or SCAM | a template, a fee, a request for ID or bank details, a move to WhatsApp or Telegram, or a job never posted together with another sign | no reply; say which sign gave it away |

3. Print the counts first, then the buckets.
4. Draft replies only for RECRUITER, REFERRAL, PEER and ASK. Check each with `wazifa:human-voice`.
5. When it is about a listed job, add the date and "recruiter reply" or "referral" after the existing text in `notes` of `wazifa/jobs.csv`, with no names or personal details.
6. The person sends every reply by hand.

Never send ID numbers, bank details or fees to anyone met in a message. The buckets are adapted from `Jakeschincariol/linkedin-agent-skill` (MIT), with its license in `LICENSE-linkedin-agent`.
