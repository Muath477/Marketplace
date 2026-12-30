---
name: poster-poster-mood
description: "First talk before any poster work: the feeling, the scene and what to avoid, chosen by him. Use for: وش مزاج البوستر, هادي ولا قوي, اسألني قبل التصميم, poster mood, ask me first."
---

# Poster mood

No research, agent, preview or build runs before this talk ends with his yes.

## The talk

His language and dialect. One question per message, 2 to 4 options, your recommendation first with a short reason. Skip what he already said. Four questions is the ceiling.

1. **Feeling.** Offer two or three from the cards below that fit the topic.
2. **The scene.** Three small pictures in words, each one sentence, truly different: what is on the sheet, how big, what it makes you think. Example for a coffee shop: "كوب واحد في النص وكل اللي حوله فاضي" / "السعر ماخذ الورقة كلها" / "طابور ناس مرسوم بخط واحد". He picks or mixes.
3. **What he is tired of.** One thing that must not appear.
4. **Who stops for it, and where.** Only when the place is unknown, because the distance decides the type size.

If he says "على كيفك", choose, write `chosen by me`, show the card, and still wait for his yes. If he is away, mark lines `assumed` and stop at the question.

## Cards

| Feeling | Space | Type | Color | Layouts | Fits |
|---|---|---|---|---|---|
| هادي (calm) | half the sheet empty | medium, light weight | two soft tones, one accent | `editorial`, `spotlight` | health, books, coffee |
| قوي (bold) | full | one phrase fills the sheet | saturated ground, strong contrast | `type`, `bold` | offers, events, sport |
| فخم (premium) | wide margins | small and exact | dark or clean white, one metal tone | `spotlight`, `split` | cars, perfume, property |
| مرح (playful) | crowded on purpose | big, tilted | three bright flat colors | `index`, `bold` | kids, food, students |
| دافئ (warm) | loose | round | earth tones and one bright accent | `split`, `editorial` | family, charity, heritage |
| تقني (precise) | grid | small marks, numbers | one dark, one signal color | `micro`, `index` | technology, courses, talks |
| يدوي (handmade) | uneven | heavy, rough | paper tones, two inks | pattern `grain` with `type` | food, culture, music |

These are starting points of this studio. His word wins.

## The card: `posters/<slug>/mood.md`

```markdown
# Mood
- Feeling: <word> because <his reason>
- Scene: <the one sentence he chose>
- Must not appear: ...
- Seen where, from how far: ...
- Picture: he has one | type only | to be made with <service>, after his yes
```

Read it back in four lines, ask for a yes, then `poster_flow.py done` and `approve`.

## Rules

- One question per message.
- The scenes differ in what is on the sheet, not in color.
- Later stages read `mood.md`. A direction that breaks it is fixed before he sees it.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
