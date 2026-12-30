---
name: taswiq-campaign-plan
description: "Plans a one-month campaign: goal, two channels, budget split with a test reserve, funnel math and weekly measures. Use for: خطة حملة, ميزانية الإعلان, campaign plan."
---

# Campaign plan

1. Read `brief.md`, `audience.md` and `position.md`.
2. Pick two channels where the buyer is, with evidence. For the choice, run room `channel-room` through `$taswiq-positioning-room`.
3. Run `taswiq_funnel_math` from the sales or sign-up target, with honest rates marked `assumed`.
4. Run `taswiq_budget_split` with a 20% test reserve.
5. Write `campaign.md`: goal, position, channels, budget, funnel, what to test in week one, what to read each week.

When the math does not close, say so in the first line and give the lever: a smaller target, a better rate or more budget.

## On Codex and Gemini CLI

This skill comes from the `taswiq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/marketing/taswiq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/marketing/taswiq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
