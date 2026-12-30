---
name: riyada-unit-economics
description: "Checks whether each customer makes money and how long the cash lasts: LTV, CAC, payback, runway. Use for: الأرقام, الربحية, كم يكفيني الكاش, unit economics, runway."
---

# Unit economics

## Steps

1. Ask for price, gross margin, monthly churn and the cost to win one customer. Take his numbers; when he has none, use a range and mark it `assumed`.
2. Run `riyada_unit_economics`.
3. Ask for cash, monthly costs, current revenue and a modest monthly growth, then run `riyada_runway` twice: with his growth and with zero growth.
4. Write `numbers.md`: inputs, results, the verdict, and the one number that moves the result most.

## Rules

- Show both runway cases side by side.
- Thin or losing economics are said plainly in the first line, with the lever that would fix them.

## On Codex and Gemini CLI

This skill comes from the `riyada` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/riyada/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/riyada/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
