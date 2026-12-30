---
name: riyada-first-customers
description: "Finds the first twenty people to talk to and runs honest problem interviews without leading questions. Use for: أول عملاء, مقابلات العملاء, كيف ألقى عملاء, customer interviews."
---

# First customers

## Steps

1. With him, list twenty reachable people who match the card: name or role, where to reach them, why they fit.
2. Write the interview script: questions about their past and what they did, never about the idea. "متى آخر مرة صار لك هذا؟", "وش سويت؟", "كم كلفك؟". No "تشتري لو...؟".
3. Draft the outreach message with `$human-voice-channel-write`. He sends it himself.
4. After each interview, log in `interviews.md`: who, date, the pain in their words, what they pay today, a commitment (time, money, intro) or none.
5. After ten interviews, count: how many described the pain without prompting, how many committed something.

## Rules

- Praise is not evidence. Only past behavior and commitments count.
- Never send a message for him.

## On Codex and Gemini CLI

This skill comes from the `riyada` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/riyada/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/riyada/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
