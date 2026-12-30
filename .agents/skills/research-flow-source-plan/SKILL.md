---
name: research-flow-source-plan
description: "Step 2: splits the research into angles and picks where to look. Use for: خطة البحث, وين نبحث, قسّم البحث, source plan, research plan."
---

# Source plan

Stage 2. Output: `research/<slug>/plan.md` and an empty `sources.md` ledger.

## Steps

1. Split the question into three to five independent angles (more only at deep depth). Each must be answerable without reading the others, so angles can run together.
2. For each angle choose channels:
   - **Web:** official pages, news, blogs, comparisons.
   - **GitHub:** when the angle is about tools, libraries, code, maintenance or adoption.
   - **Docs:** `Context7` for a library or framework when it is connected.
   - **Public social:** when the angle is about how people use, rate or complain about something.
   - **His apps:** a connected Drive, Gmail or similar, when the angle is about his own material; search the connector registry before the web.
3. Write two or three queries per angle in different words, short (one to six words), plus one query aimed at the opposite view.
4. Set the stopping rule per angle: enough when the sub-questions it owns each have one tier 1 source or two independent lower tiers; stop after the planned number of searches even if gaps remain, and report them.
5. Write the plan, show it, and wait for his approval.

## Plan file

```markdown
# Source plan: <slug>
| Angle | Sub-questions owned | Channels | Queries | Stop when |
|---|---|---|---|---|
```

## Ledger file

`sources.md` starts with the header from `research-flow/references/source-tiers.md` (claim, source, tier, date read, how read, confidence).

## Rules

- Each sub-question from the brief belongs to exactly one angle.
- No channel is added that the brief did not allow.
- Add nothing the brief did not ask for.

## On Codex and Gemini CLI

This skill comes from the `research-flow` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/research-flow/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/research-flow/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
