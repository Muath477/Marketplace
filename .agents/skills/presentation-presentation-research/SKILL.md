---
name: presentation-presentation-research
description: "Finds sourced facts and numbers for the slides. Use for: ابحث للعرض, ابغى أرقام للشرائح, مصدر الرقم, research for the deck, find statistics."
---

# Presentation research

Used by the content stage whenever the storyline marks evidence as `need`. Output: `sources.md`.

## Steps

1. Read the scope card. If web research is not allowed, stop and ask him for the material or for permission.
2. For each slide with `need`, search for the single fact the slide needs. One slide, one fact; do not collect extras.
3. Prefer the original source (the organisation's own page, a government or standards body, the paper) over articles that quote it.
4. Record each fact in `sources.md`. If you cannot find a reliable source, tell him and change the slide to a statement without the number. Do not estimate.
5. Numbers he gave you in his own material need no outside source; record "from his material" with the file name.

## sources.md

```
| Slide | Fact as written on the slide | Source (title, URL or file) | Date checked | Status |
|---|---|---|---|---|
| 4 | 70% of learners leave before half | ... | 2026-11-25 | verified / his material / sample |
```

## Rules

- `sample` means a placeholder number. A slide carrying a sample number says so on the slide (for example "أرقام تجريبية") so nobody reads it as real.
- Quote at most a few words from any source; write facts in your own words.
- A claim you cannot source is removed, not softened.
- Never add a fact because it would make the slide better. Only the facts the storyline asked for.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
