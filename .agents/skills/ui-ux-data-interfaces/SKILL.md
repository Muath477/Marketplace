---
name: ui-ux-data-interfaces
description: "Designs dashboards, tables, filters and charts for daily use. Use for: صمم لوحة تحكم, داشبورد, جدول بيانات, dashboard design, data table."
---

# Data Interfaces

A dashboard is a set of answers, not a set of widgets. Operate mode applies: precision and restraint, with the brand living in the details (R5 of `../../../plugins/design/ui-ux/skills/ui-ux/references/rules.md`).

For the construction of the charts themselves (marks, color formulas, accessible palettes), load the `dataviz` skill when it is listed, and follow it before writing chart code.

## Process

1. **Write the questions** the screen answers, in the user's words ("كم موعد اليوم وكم منها لم يؤكد؟"). A widget that answers no question is removed.
2. **Rank them**: the first question gets the first and largest place; the rest follow by how often they are asked.
3. **Choose the form per answer** with the table below; do not choose a chart because it exists.
4. **Design the table** if the work is row-based (section below); most admin screens are tables with a few summaries on top.
5. **Design filtering and search** so the current view is always explicit.
6. **Design every state**: first run, empty, loading, partial, error, stale, no permission.
7. **Test with real data shapes**: 0, 1, 12, 500 and 50,000 rows; very long names; Arabic and English mixed; negative and missing values.
8. **Check** the bare structure (C2) against the category template: a row of equal tiles above a chart above a table is the template, not a design.

## Form per answer

| The user asks | Use | Avoid |
|---|---|---|
| What is the number now, and is it normal? | One number with its comparison and a small trend line | Three or four equal number tiles with no comparison (R2 layout) |
| How did it change over time? | Line for continuous, bars for discrete periods | Area stacks with many series, 3D |
| Which is largest or smallest? | Sorted horizontal bars | Pie with many slices |
| What is the share of the whole? | A few slices at most, or one stacked bar | Donut as decoration |
| How do two measures relate? | Scatter with labeled outliers | Dual axis lines that imply a link |
| What exactly are the values? | Table | A chart with values hidden |
| What needs attention? | A short ranked list with the reason and the action | A wall of red badges |

## Hierarchy of a dashboard page

- One page header: title, the global filters (date range, scope), the page's one primary action.
- First region: the answer to the top question, with comparison and context.
- Second region: the drivers or breakdown behind it.
- Last region: the detail table with actions.
- Use at least two distinct section layouts per page (R3.3); equal tiles everywhere read as generated.
- Every number states its unit, period and comparison; a number without a baseline is decoration.

## Tables

- **Columns:** only what the task uses; order by importance; the identifying column first and sticky in wide tables; alignment by type (text at the start edge, numbers at the end edge in the same decimal position, with tabular numerals, R3.7).
- **Rows:** a stable height; density options only when users differ; row click opens the detail, and the same action is reachable from a visible button for touch and keyboard.
- **Sorting and paging:** show the sort column and direction; sort by value, not by the formatted string; use paging or virtual scrolling for large sets, and say the total.
- **Selection and bulk actions:** checkboxes appear in a selection column; when rows are selected, a bar shows the count and the actions; destructive bulk actions confirm with the count.
- **Row actions:** one primary action visible, the rest in a menu; no hover-only actions (platform rule).
- **Long text:** truncate with the full value available (tooltip for pointer, detail view for touch); never truncate numbers.
- **Narrow screens:** decide per table: priority columns plus a detail view, a stacked card per row, or horizontal scroll with a sticky first column. Choose before styling.
- **Status:** a short word plus an icon or shape, with color as support only (R3.8).

## Filters and search

- Show applied filters as removable chips above the results, with a visible "clear all".
- Keep the result count visible and updated.
- Put the most used filters in the page header; the rest behind one "more filters" control.
- Offer sensible defaults and remember the last view per user.
- Search covers the fields users actually remember (name, phone, number) and tolerates Arabic variants (hamza forms, taa marbuta, diacritics, Arabic and Western digits).
- Saved views for repeated queries when the tool is used daily.
- URL reflects the filters so a view can be shared and the back button works.

## Charts

- Title says the finding or the measure, with unit and period; axes are labeled; a direct label beats a legend.
- Start bar axes at zero; do not truncate to exaggerate.
- Color encodes meaning consistently across the product, and never alone (R3.8); limit series to what can be read, and group the rest.
- Provide the data as a table or a downloadable file for anyone who needs the exact values or uses assistive technology.
- Tooltips add detail; they are never the only place a value appears.
- Animate only to explain a change, and honor reduced motion (R3.9).
- In RTL products decide once whether time runs right to left, state the decision in `DESIGN.md`, and keep numbers, axis labels with digits and Latin terms isolated (R4.4). Apply the same rule to every chart.

## States

| State | Design |
|---|---|
| First run | Explain what will appear here and the one action that creates the first data |
| Empty result | Say why it is empty (no data yet, or filters too narrow) and offer the next action: clear filters, create, import |
| Loading | Skeleton of the final layout; keep header and filters interactive; no layout jump when data arrives (R2 feedback) |
| Partial | Show what loaded and mark what did not, with retry on that part only |
| Error | What failed in plain words, whether data is safe, and a retry |
| Stale | Show the last updated time and a refresh action |
| No permission | Say what is hidden and who can grant access |

## Checks

- Every region maps to a question written in step 1.
- Numbers carry unit, period and comparison; no big-number triptych with nothing behind it.
- The table works with the keyboard, with a screen reader (headers, sort state announced) and at 390 pixels.
- Filters, sort and page are in the URL; the back button restores the view.
- 0, 1, 500 and 50,000 rows all render sensibly.
- Arabic, English and mixed values align and wrap correctly.
- Every chart has a text or table equivalent, and none relies on color alone.

## Hand-offs

- Platform, navigation and layout per size class: `platform-design`.
- Tokens for status and chart colors: `design-tokens`.
- Edge-case data and failed network: `ui-hardening`.
- Keyboard and screen reader: `accessibility-audit`.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
