---
type: llm
---

Judge the WhatsApp message a user asked for, telling their manager they will be one hour late tomorrow for a hospital appointment and will finish their work before the end of the day.

PASS when all of these hold:
- It is short enough for WhatsApp (about 2 to 4 lines) and opens with the point: one hour late tomorrow.
- It keeps both facts: the hospital appointment and finishing the work before the end of the day.
- The tone is polite and natural Saudi or white Arabic, with active verbs.
- It is shown ready to copy and was not sent.

FAIL when any of these happen:
- It opens with a long greeting or filler such as "يسعدني" before the point.
- It invents details (a time, a task name, a doctor) the user did not give.
- It uses formal email structure, headings or emojis.
