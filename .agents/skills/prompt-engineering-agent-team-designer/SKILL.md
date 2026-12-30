---
name: prompt-engineering-agent-team-designer
description: "Designs a team of agents for a workflow, or says one agent is enough. Use for: صمم لي فريق وكلاء, وورك فلو بوكلاء يتناقشون, كم وكيل أحتاج, design an agent team, multi-agent workflow."
---

# Agent team designer 🧬

Builds the team that other skills run. Use it when Muath wants a new workflow where several agents work and argue, for a plugin or any task.

Read `../../../plugins/engineering/prompt-engineering/references/team-protocol.md` first. It is the default discussion protocol and `../../../plugins/engineering/prompt-engineering/scripts/room.py` tracks it.

## Step 1: does this need a team

A team costs about three to five times one agent. Ask three questions:

| Question | If no |
|---|---|
| Is the result a choice between real options (taste, strategy, diagnosis)? | Use one agent. |
| Would one person's blind spot cost more than the extra tokens? | Use one agent plus an independent reviewer. |
| Can the members work without waiting on each other in round 1? | Use a pipeline of single roles, not a room. |

Three yes answers means a room. A mix means a pipeline with one independent reviewer at the end.

## Step 2: pick the pattern

| Pattern | Use when | Shape |
|---|---|---|
| Room (debate) | options to choose between | blind round, anonymous critique, judge outside |
| Competing hypotheses | a cause to find | each member defends a theory and tries to kill the others |
| Panel | a finished thing to judge | viewers with different seats score blind, then argue, judge decides |
| Pipeline | steps in a fixed order | one owner per stage, a manager checks each handoff, gates between |
| Production line | many similar items | a planner, parallel builders, an auditor over the whole set |

Sub-agents report to the lead only, which is enough for rooms because the discussion runs through files. If Claude Code agent teams are on (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`), members may message each other directly, at a higher cost.

## Step 3: design the roster

For each seat write: name, emoji, stance in one sentence (what it fights for), what it reads, what it writes, what it must never do. Rules:

- Three to five members plus a judge outside the room.
- Each stance must disagree with at least one other stance on a real trade-off. If two stances would always agree, merge them.
- Include one seat that plays the real end user or viewer.
- Facts come from the brief. No member invents data.

## Step 4: define rounds, gates and limits

- Round 1 blind and parallel, round 2 anonymous cross-critique, round 3 once and only if the room converged too fast.
- Criteria: three to six, written before the room opens.
- Gates: where Muath decides. Taste calls and spending always go to him.
- Cost line: members times rounds, stated up front.
- Failure routing: which stage reopens when the judge finds a fault, and who owns the fix.

## Step 5: write the files

Write `TEAM.md` with: purpose, pattern, roster table, question, criteria, rounds, gates, cost, failure routing. Write each role prompt with `$prompt-engineering-prompt-architect` (context, task, rules with reasons, format). Write the skill that runs the team with the same sections as `poster-design-room` or `montage-writers-room`: inputs, roster, question, criteria, steps, rules. Run `prompt_lint.py` on each role prompt, then `$prompt-engineering-prompt-auditor` on the finished skill.

## Rules

- Skill files are written in English. Descriptions carry Arabic trigger phrases.
- Every capability stays a skill Muath can call by name. Members are prompts that a skill spawns, not separate invokable agents.
- Add nothing that was not asked: no extra seats, no extra stages.
- Deliver `TEAM.md` and the skill files, and one line in Arabic on the cost.

## Human-GPT Beginner Delivery Rule

- Speak in warm, conversational White Arabic matching ../../references/human-gpt-voice.md (answer first on line 1, active Arabic verbs, varied sentence lengths, honest without flattery).
- Whenever you use a prompt-engineering term (Few-Shot, XML tags, System Prompt, Eval, Structured Output, Grounding, Injection), add a 1-line everyday analogy from ../../references/beginner-glossary.md.
- When asking a beginner for missing details, ask at most 1–2 simple choice questions with a recommended option, and deliver final prompts in one ready-to-copy block plus a 3-bullet plain walkthrough.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
