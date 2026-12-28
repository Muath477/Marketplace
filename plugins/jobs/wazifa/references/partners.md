# Partner plugins

Plugins from other authors, listed by their own repo. The pinned commit of each is in the marketplace file. They are installed from their source, not copied here.

| Plugin | Author and repo | License | What it adds | How to call it | Review skill | Use it for |
|---|---|---|---|---|---|---|
| `career-ops` | santifer, `career-ops-hq/career-ops` | MIT | job scoring in an A to H report, CV tailoring, tracker | skill `career-ops` | none | a second score on a job post |
| `job-hunt-skills` | Remotivated, `Remotivated/job-hunt-skills` | MIT | claim check, resume audit, company research, interview coach | skills `claim-check`, `resume-auditor`, `company-research` | `claim-check` | catching invented claims, researching a company |
| `resume-skills` | Param Choudhary, `Paramchoudhary/ResumeSkills` | MIT | 22 skills: ATS check, job post analysis, salary and offer prep | skills `resume-ats-optimizer`, `job-description-analyzer`, `salary-negotiation-prep` | `resume-ats-optimizer` | second ATS read |
| `hiring-panel` | Alex Chen, `alexyc9381/hiring-panel-skill` | MIT | seven readers try to reject the CV | run `/hiring-panel` itself, not inside a review | none | a hard review before a big application |
| `swe-interview-coach` | kirilxd, `kirilxd/swe-interview-coach` | MIT | STAR stories, system design and coding mocks with a local test harness | `/swe-interview-coach:mock-behavioral`, `mock-coding`, `mock-sysdesign` | none | software interviews |
| `algo-sensei` | karanb192, `karanb192/algo-sensei` | MIT | data structures and LeetCode mentor with hints | skill `algo-sensei` | none | coding rounds |

## Cautions

- `career-ops` runs a session-start hook that installs its Node packages and creates a data folder. It covers no Saudi job boards; use `wazifa:job-hunt` for those.
- `hiring-panel` runs seven agents, so it costs more tokens. Use it for one important CV, not every job.
- `swe-interview-coach` opens a local canvas and runs your code on your machine.
- `resume-skills` includes `resume-quantifier`, which estimates numbers. Use it only to find where a number would help, then ask the user for the real one.
- Left out on purpose: plugins that submit applications on their own or upload the CV to a third party.
