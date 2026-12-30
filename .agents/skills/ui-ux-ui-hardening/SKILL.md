---
name: ui-ux-ui-hardening
description: "Tests an interface with long text, Arabic, empty data and errors. Use for: جهّز الواجهة للإنتاج, حالات الحافة, الواجهة تخرب مع بيانات حقيقية, harden."
---

# UI hardening

A design that only works with perfect sample data is not ready. Push real-world inputs through every screen and design what happens. Method adapted from the harden and onboard commands in pbakaus/impeccable (Apache 2.0).

## 1. Throw real inputs at each screen

Start with `python3 ../../../plugins/design/ui-ux/live/stress_check.py <address> --out ui-reports/<page>`. It tries long text, a word with no spaces and 200 percent text by itself. The rest of the table is by hand.

| Input | Try | Expect |
|---|---|---|
| Long text | a 60-character Arabic name, a 300-word description | wraps or clamps cleanly, no overflow, no hidden actions |
| Short or empty | one letter, an empty optional field | layout holds, no orphan labels |
| Mixed direction | an English email inside Arabic text, a phone number, code | correct order with `<bdi>` or `dir="auto"` |
| Big numbers | 1,250,000 ر.س, 99+ notifications | readable, tabular digits in tables, no wrapping mid-number |
| Many items | 1,000 rows, 60 options | pagination, search or virtualised list; selects become comboboxes |
| No data | new account, no results, filtered to zero | a designed empty state with the next action |
| Dates and time | end of month, Ramadan hours, time zones | the calendar and format the audience expects |

## 2. Break the network and the server

Use the browser's network throttling and offline mode, and make the API return errors:
- Slow (3G): a skeleton of the final layout appears within 300 ms; no layout jump when data arrives.
- Offline: say so, keep what the user typed, retry when back.
- 400 and validation: errors next to the fields, input kept.
- 401 and 403: say what access is missing and how to get it.
- 404: a page that helps the user continue.
- 500 and timeouts: what happened and a retry; never a blank screen or a raw stack trace.
- Double click and double submit: the action runs once; the button shows progress and keeps its label.

## 3. Every component, every state

For each interactive component, check it has: default, hover, focus-visible, active, disabled, loading, error, selected. For each screen: first run, empty, loading, error, success, dense (lots of data). A state that does not exist yet is designed with the existing tokens.

## 4. Text overflow, the plain way

```css
.appointment-title {
  overflow-wrap: anywhere;
}

.appointment-note {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.booking-row > * {
  min-width: 0;
}
```

Truncated text keeps the full value reachable (a title attribute or an expand action).

## 5. First run and onboarding

The first screen a new user sees is not an empty table. Show what this place is for and the one action that fills it; use real examples, not lorem. Sample data, when offered, is clearly marked and easy to remove.

## Output

A table: screen, input or condition, what happened (screenshot), fix. Fixes follow `ui-ux/references/frontend-code.md` (beginner-readable level, one file per page, existing tokens, no comments). Re-run the failing cases after the fix and show the new screenshots.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
