---
name: presentation-presentation-brief
description: "Step 1: a one-page brief for a presentation. Use for: بريف العرض, وش المطلوب بالبرزنتيشن, presentation brief, what should the deck say."
---

# Presentation brief

Stage 1. Output: `brief.md` in the deck folder. Gate: Muath approves it.

## Steps

1. Read what he gave you. If `project_profile.md` is in the deck folder, it is the main source: goal, audience, facts, brand and allowed sources start from it, and you ask only about its Gaps. If he attached material (a report, notes, a README, a video script), read it fully; it is the main source and goes in the scope card.
2. Ask one round, at most five questions, only for what you cannot infer. Use AskUserQuestion with a recommended answer first. Skip a question when the request already answers it.
3. State defaults for everything he did not answer and write them under "Assumptions".
4. Write `brief.md` and show it to him in Arabic, in five lines. Wait for his yes.

## Questions to pick from

| Ask | Default if he does not answer |
|---|---|
| Who is the audience and what do they already know? | Mixed audience, no technical background |
| What should they think, feel or do after the last slide? | One clear next step |
| Where is it shown (room projector, screen share, printed) and for how long? | Projector, 15 minutes |
| Language and register | Arabic, clear Modern Standard, Western digits |
| Facts that must appear exactly (names, dates, numbers, links) | None invented |
| Anything that must stay out | Nothing outside the brief |
| Brand colour, logo, existing template | None; use a theme from `../../../plugins/content/presentation/references/themes.md` |
| Deadline | None |

## brief.md

```
# Brief: <title>

## Assumptions
- one line each

## Goal
One sentence: after the last slide the audience will ...

## Audience and setting
## Length and slide count (minutes, about N slides)
## Language, register, digits, theme
## Facts that must appear exactly
## Sources allowed
Files he gave, links he gave, and "web research allowed: yes/no"

## Scope card
- Must include: ...
- Must stay out: ...
- Not doing: speaker notes, PowerPoint file, translations (only if he did not ask)
```

## Rules

- The scope card is the contract. Later stages may not add a section, a fact or an image that is not in it without coming back to him.
- Slide count rule of thumb: minutes divided by 2 or 3. State the number.
- Do not write slide titles yet. That is the next stage.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
