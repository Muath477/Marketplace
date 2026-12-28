# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/wazifa:wazifa-job-sprint` | From one master CV and up to five job posts: fit score per job, three blind tailored drafts, three fact checkers voting on every line, an ATS fix loop of three rounds at most, then a CV, cover note and five interview questions per job, ranked in Arabic. Nothing is sent | `cv`, `jobs` (a list) | `cv_language`, `reply_language`, `target_city`, `output_dir`, `plugin_dir` |
| `/wazifa:hr-plan` | Plan a CV in the order HR reads it, before it is written. Three separate readers check the plan | `cv_path`, `role`, `years`, `plan_path`, `plugin_dir` | `employer`, `switching`, `post_path`, `keywords_path` |
| `/wazifa:idea-validation` | Research an idea from six angles, verify every source, then score it out of 50 with independent judges | `idea_card`, `research_prompt` | `output_dir` |
| `/wazifa:mvp-and-experiment` | Cut an idea to its smallest seven-day version and have a critic attack the experiment | `idea_card` | `weakest_assumption` |
| `/wazifa:post-factory` | Write three competing LinkedIn drafts, merge the best one and audit it before publishing. Drafts only | `topic` | `audience`, `language`, `voice_profile_path` |
| `/wazifa:cross-check` | Send a CV to up to three installed partner reviewers, drop every suggestion that adds a new fact, and join the rest | one installed partner | `cv`, `job`, `facts`, `reviewers` (a list), `report_dir`, `plugin_dir` |
| `/wazifa:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
