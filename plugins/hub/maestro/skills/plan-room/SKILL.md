---
name: plan-room
description: "A planning room for a goal that spans weeks and fields: four planners draft blind (fastest, cheapest, best quality, lowest risk), critique each other anonymously, a judge merges one plan, and every step is routed to a plugin. Use for: خطة كاملة, خطط لي, رتب لي الشغل على أسابيع, plan room, plan my project."
---

# Plan room

Run the workflow `maestro:maestro-plan-room` with:

- `goal`: the goal in one sentence (required)
- `weeks`: how many weeks (default 4)
- `constraints`: his time, money and skills in a few words

Show the result as a board: week, task, deliverable, done-when test, and the plugin with its start command for each step. Put the biggest risk first.

Without the Workflow tool, run the four planners with the Agent tool in parallel, then one critique round, then merge yourself as the judge, and route each step with `maestro_find_plugin`.

Answer in `${user_config.reply_language}`.
