# injaz

Daily work in Arabic with Gmail and Google Calendar. Sort the inbox, brief each meeting, plan the day in time blocks around real meetings, keep track of promises and review the week. Drafts only: nothing is sent, accepted or deleted without his yes on that exact item.

## Start

`/injaz` then say «رتب يومي» or «جهزني لاجتماع الساعة 10».

## Needs

The Gmail and Google Calendar connectors. Without them, it works from what he pastes.

## Skills

| Skill | Does |
|---|---|
| `injaz` | entry point |
| `inbox-triage` | act, reply, read, skip, late replies first |
| `meeting-brief` | one page before a meeting |
| `day-plan` | time blocks around meetings |
| `week-plan` | the week with a protected focus block |
| `follow-ups` | promises both ways |
| `weekly-review` | done, slipped, one change |

## Agents

`inbox-sorter`, `meeting-briefer`, `planner`, `plan-skeptic`.

## Workflows

`injaz-morning` (calendar and inbox in parallel, plan, cut, brief) and `team-room` (`priority-room`).

## MCP

`injaz-tools`: `injaz_priority_matrix`, `injaz_time_blocks`, `injaz_reply_due`. Node only, no packages. Without MCP: `node mcp/call_tool.mjs <tool> '<json>'`.

## Works with

`human-voice` for reply wording, `presentation` for meeting decks, `bayan` for sheets.
