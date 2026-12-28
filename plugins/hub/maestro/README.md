# Maestro · المايسترو

The front door of the muath-all marketplace. Tell it what you want in any field, and it finds the right plugin, starts it, and joins several plugins when a goal crosses fields.

## ابدأ

```text
/plugin install maestro@muath-all
/maestro
```

| تبي | اكتب |
|---|---|
| تعرف أي بلوقن يناسبك | «أبي بوستر وعرض لمشروعي، وش أستخدم؟» |
| إطلاق كامل لفكرة أو منتج | `/maestro:launch-kit` ثم الفكرة والاسم والرابط |
| خطة على أسابيع تشمل كذا مجال | `/maestro:plan-room` |
| تتأكد إن كل ملفات المشروع متطابقة | `/maestro:pack-check` |
| تشوف كل البلوقنات | `/maestro:catalog` |

## What is inside

| Part | Name | What it does |
|---|---|---|
| Skills | `maestro`, `launch-kit`, `plan-room`, `pack-check`, `catalog` | Routing, launch kits, plans, consistency checks, catalog |
| Workflows | `maestro-launch-kit` | Brief lock, blind idea stress test, message tournament, one producer per deliverable, consistency court with three refuters per issue, fix loop up to three rounds, Arabic handover |
| | `maestro-plan-room` | Four blind planners, anonymous critique, judge merge, every step routed to a plugin |
| Agents | `maestro-router`, `maestro-strategist`, `maestro-producer`, `maestro-consistency-auditor`, `maestro-judge` | Route, position, produce, audit, judge |
| MCP server | `maestro-tools` | `maestro_find_plugin`, `maestro_plan_route`, `maestro_brief`, `maestro_pack_check`, no network |
| Monitor | `launch-kit-files` | Reports each file a launch kit saves, starting the first time `launch-kit` runs |
| Output style | `maestro-brief` | Answer first, then the route as numbered steps |
| Theme | Maestro Night | A dark theme with a lime accent |
| Settings | `reply_language`, `output_folder`, `launch_depth` | Set in `/plugin configure maestro@muath-all` or `/config` |
| Evals | `route-poster-and-deck`, `launch-kit-request` | Run with `claude plugin eval .` from this folder |

Workflows, monitors and themes run in Claude Code. On claude.ai and the phone, the skills follow the same phases with the agents.

Maestro never publishes, posts, sends, applies or pushes anything. Facts come only from you.

License: MIT.
