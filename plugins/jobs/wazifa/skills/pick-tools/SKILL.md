---
name: pick-tools
description: "Shows which plugins of this marketplace are installed and which fit the user's job search now. Use for: وش أنزّل, وش البلقنات المناسبة, which job plugins."
---

# Pick tools

1. Run `claude plugin list --json` and read which plugins from this marketplace are installed. If it is not available, ask the user to run `/plugin` and paste the list.
2. Read where the search stands from `wazifa/jobs.csv` and the user's message: building the CV, applying, or interviewing.
3. Answer in two short lists with `${CLAUDE_PLUGIN_ROOT}/references/partners.md`:
   - **Keep:** installed and useful now, one line each.
   - **Add:** at most two, each with why and `/plugin install <name>@muath-wazifa`.

| Stage | Add |
|---|---|
| CV | `job-hunt-skills`, `resume-skills` |
| applying abroad | `career-ops` |
| software interviews | `swe-interview-coach`, `algo-sensei` |
| one big application | `hiring-panel` |

Recommend, never install. Installing is the user's step.
