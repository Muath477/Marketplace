---
name: riyada-pitch
description: "Builds the pitch story: one-minute version, ten-slide order and the ask, then hands it to the presentation plugin. Use for: بتش, عرض للمستثمر, pitch deck, pitch."
---

# Pitch

## Steps

1. Read `idea.md`, `market.md`, `numbers.md` and `validation.md` when they exist.
2. Write `pitch.md`: the one-minute version, then ten slides: problem, customer, solution, why now, market, business model, traction, competition, team, ask.
3. For a choice between openings, run room `pitch-room` through `$riyada-idea-court`.
4. Hand `pitch.md` to `$presentation` for the deck.

## Rules

- Every slide claim points to a file or a link.
- No traction slide without real numbers; write what was tested instead.

## On Codex and Gemini CLI

This skill comes from the `riyada` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/riyada/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/riyada/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
