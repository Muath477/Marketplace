---
name: portfolio-studio
description: "Start here to build a developer portfolio in Arabic and English that is his and not the market's: thinks with him through questions, gathers checkable proof from his repos, invents original concepts from his own world, builds a colorful, eye-comfortable, interactive site, and has it judged by a blind expert panel. Use for: بورتفوليو, موقع شخصي, سو لي بورتفوليو, portfolio, personal site, developer portfolio."
---

> Paths that start with `../../../plugins/design/portfolio-studio` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Portfolio studio

A portfolio wins in the first 50 ms and convinces in the next two minutes. This studio works in that order: the eye first, then proof a staff engineer can check.

## The path (each step is a skill he can call by name)

| Step | Skill | Workflow | Output |
|---|---|---|---|
| 1. Think together | `think-together` | `../../../plugins/design/portfolio-studio/workflows/discovery.js` | brief.md |
| 2. Gather proof | `evidence` | inside `discovery` | facts.md, demo loops |
| 3. See the market | `trends` | none | market rows with links |
| 4. Invent the idea | `idea-lab` | `../../../plugins/design/portfolio-studio/skills/idea-lab/SKILL.md` | three concepts, he picks one |
| 5. Color | `palette` | inside `idea-lab` | tokens for light and dark |
| 6. Lock the system | `design` | none | layout, type, motion rules |
| 6b. Motion | `motion` | none | one signature moment, reveals, reduced-motion twins |
| 7. Write project pages | `case-study` | none | project blocks in profile.md |
| 8. Build | `build` | none | the site folder |
| 9. First glance | `first-glance` | none | eye-path report |
| 10. Expert panel | `expert-panel` | `../../../plugins/design/portfolio-studio/skills/expert-panel/SKILL.md` | ranked fixes |
| 11. Audit and ship | `audit`, `deploy` | `../../../plugins/design/portfolio-studio/workflows/audit-and-upgrade.js` | live site |

The whole path in one run: `../../../plugins/design/portfolio-studio/workflows/full-portfolio.js`. It stops twice on purpose: for his answers, and for his pick among the three concepts.

## How to work with him

- Ask before designing. Use the question tool, three questions at most per round, each with a recommended answer and why.
- Show, do not describe: screenshots, swatch strips, the three concepts side by side.
- Tell him the truth about quality. Report the panel's scores even when they are low, and what is still weak.

## Rules

- Every number comes from facts.md with a source; `check_facts` must pass. The live page beats an old README.
- Familiar skeleton, novel skin (`references/creative-methods.md`): readers judge in 17-50 ms and prefer pages that look like what they expect, so creativity goes in the metaphor, color, one signature interaction and details.
- Color: many hues, each with a job, comfortable on the eyes (`references/color-comfort.md`).
- Refuse the clichés in `references/cliches-2026.md` unless he chooses one.
- No WebGL-only hero, no blocking loader, every motion has a reduced-motion state and keyboard access.
- Arabic first when he writes Arabic: real Arabic font, tracking 0, line height about 1.8, direction checked in every SVG.
- Nothing is pushed or deployed without his yes.

## Tools

The `portfolio-engine` MCP server: `parse_profile_markdown`, `scan_local_projects`, `scaffold_portfolio`, `generate_github_readme`, `audit_portfolio`, `check_facts`, `repo_evidence`, `convert_media`, `make_palette`, `check_palette`, `check_cliches`, `glance_check`. From the shell:

```bash
python3 ../../../plugins/design/portfolio-studio/mcp/run_tool.py <tool_name> '<json arguments>'
```

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `audit`: `../../../plugins/design/portfolio-studio/skills/audit/SKILL.md`
- `build`: `../../../plugins/design/portfolio-studio/skills/build/SKILL.md`
- `case-study`: `../../../plugins/design/portfolio-studio/skills/case-study/SKILL.md`
- `deploy`: `../../../plugins/design/portfolio-studio/skills/deploy/SKILL.md`
- `design`: `../../../plugins/design/portfolio-studio/skills/design/SKILL.md`
- `evidence`: `../../../plugins/design/portfolio-studio/skills/evidence/SKILL.md`
- `expert-panel`: `../../../plugins/design/portfolio-studio/skills/expert-panel/SKILL.md`
- `first-glance`: `../../../plugins/design/portfolio-studio/skills/first-glance/SKILL.md`
- `from-markdown`: `../../../plugins/design/portfolio-studio/skills/from-markdown/SKILL.md`
- `idea-lab`: `../../../plugins/design/portfolio-studio/skills/idea-lab/SKILL.md`
- `interview`: `../../../plugins/design/portfolio-studio/skills/interview/SKILL.md`
- `motion`: `../../../plugins/design/portfolio-studio/skills/motion/SKILL.md`
- `palette`: `../../../plugins/design/portfolio-studio/skills/palette/SKILL.md`
- `think-together`: `../../../plugins/design/portfolio-studio/skills/think-together/SKILL.md`
- `trends`: `../../../plugins/design/portfolio-studio/skills/trends/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
