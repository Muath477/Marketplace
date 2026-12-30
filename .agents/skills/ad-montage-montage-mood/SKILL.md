---
name: ad-montage-montage-mood
description: "First talk before any video work: the feeling, the scenario and the pace, chosen by him. Use for: وش المزاج, السيناريو قبل الشغل, هادي ولا حماسي, اسألني قبل ما تبدأ, video mood, scenario first."
---

# Mood and scenario

Nothing is researched, rendered or handed to an agent before this talk ends with his yes. It costs a few messages. A film in the wrong mood costs the whole job.

Read `../../../plugins/content/ad-montage/references/mood-cards.md` first.

## The talk

Speak his language and dialect. One question per message, 2 to 4 options, your recommendation first with a five-word reason. Use the question tool when the session has it. Skip whatever he already said. Stop as soon as the card is full; six questions is the ceiling.

1. **Feeling.** "وش تبي اللي يشوفه يحس فيه؟" Offer the two or three moods from the cards that fit the product, never the whole list.
2. **Pace.** Follows the mood. Ask only when the product pulls the other way.
3. **Sound.** His voice, music only, natural sound, or silent with words on screen.
4. **What to stay away from.** One thing he is tired of seeing.
5. **Scenario.** Write three small films from three different shapes in the cards. Four lines each: second 0 to 3, the middle, the turn, the last picture. Plain words, no camera terms. He picks one, or mixes two.
6. **Ending.** The last picture and the one action.

If he says "على كيفك", choose, write `chosen by me` beside each choice, show the card and still wait for his yes.

If he is not in the chat, fill the card, mark every line `assumed`, stop, and leave the question as the last message.

## The card: `mood.md`

```markdown
# Mood
- Feeling: <one word> because <his reason>
- Pace: <cuts in 5 s> | camera: <still, slow push, lively>
- Light and color: <plain words>
- Sound: ...
- Stay away from: ...

# Scenario
0-3s: ...
Middle: ...
Turn: ...
Last picture: ...
Action: ...

# What this will take
Material he has: ...
Material missing: ...
Paid or outside services: none | <which, and why>
```

Read the card back in five lines or fewer and ask for a yes. Then `done <folder> mood` and `approve <folder> mood "his words"`.

## Handing on

- `theme-lock.json` takes its energy and `cuts_per_5s` from the card.
- The market count may show that everyone uses this mood. Tell him in one line; the mood stays his.
- Every later stage reads `mood.md`. A script or sample that breaks it goes back before he sees it.

## Rules

- No agent, workflow, search or render during the talk.
- Never ask two questions in one message.
- The three scenarios differ in what happens, not in wording.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
