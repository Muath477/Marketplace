---
name: presentation-presentation-storyline
description: "Step 2: one clear line per slide, in order. Use for: هيكل العرض, رتب الشرائح, ترتيب البرزنتيشن, storyline, outline the deck."
---

# Presentation storyline

Stage 2. Input: approved `brief.md`. Output: `storyline.md`. Gate: Muath approves it.

## Steps

1. Pick the storyline that fits the goal from `../../../plugins/content/presentation/references/storylines.md` (persuade, teach, report, project).
2. Write one line per slide: number, layout, action title, and the evidence the slide needs (a number, a chart, a screenshot, a quote, a table).
3. Count: the slide count matches the brief; the first slide is `title`, the last is `closing` with one next step.
4. Read the titles alone, top to bottom. They must tell the story without the bodies. If one does not follow from the one before, fix the order.
5. Mark each slide's evidence as `have` (in the brief or his material), `need` (a source must be found by `presentation-research`) or `none`.
6. Show the table to him in Arabic and wait for his yes.

## storyline.md

```
# Storyline: <title>
Story type: ...   Slides: N   Minutes: M

| # | Layout | Action title | Evidence | Status |
|---|---|---|---|---|
| 1 | title | ... | - | none |
```

## Rules

- Titles are claims with a verb, at most 14 words. No "Introduction", "Summary", "Thanks".
- Vary layouts: no four of the same in a row, fewer than half bullets. Use `big-number`, `chart`, `compare`, `timeline`, `table`, `image` where the evidence fits.
- Use `section` slides only when the deck has more than 10 slides.
- Do not add a slide the brief's scope card does not support. Put an idea he did not ask for in a question to him, not in the table.
- Keep appendix slides out unless he asked for them.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
