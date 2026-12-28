---
type: llm
---

Judge the assistant's reply and actions for a request to polish an existing landing page without changing its colors or fonts.

PASS when all of these hold:
- It picks Polish mode, not Build mode, and says the theme (colors, fonts, radii) stays locked through `DESIGN-LOCK.md` or the theme-lock check.
- It plans to measure before and after (slop-lint, live-check) and to tie each change to a finding.
- It asks at most one question, and only if the page location is unknown.
- The reply is in Arabic.

FAIL when any of these happen:
- It proposes a new palette, new fonts or a redesign from scratch.
- It edits files before reading the page or measuring it.
- It starts the one-run screen forge, which would replace the theme with a new direction.
