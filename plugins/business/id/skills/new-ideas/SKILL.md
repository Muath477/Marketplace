---
name: new-ideas
description: "Finds new ideas from his own skills, his people and what changed lately, then keeps the best three. Use for: عطني أفكار, وش أبني, أبغى فكرة جديدة, ولّد أفكار, give me ideas, what should I build."
---

# New ideas

For when he has no idea yet. If he already has one, go to `id:think-together`.

## Start with him, one question at a time

Three questions, each with options, skipping what he already said:

1. Who can he reach this week? Students, shops, a clinic, a family business. People he can call beat a large market.
2. What did he see someone do by hand, twice, this month?
3. What will he not touch? A field, a type of work, a time limit.

## Look from different sides

| Side | Question |
|---|---|
| Repeated pain | What do these people complain about in their own words? |
| Something changed | Which new rule, price, tool or habit made this possible in the last year? |
| Moved from elsewhere | What works in another country or field and is missing here? |
| Leftovers | Which part of what he already built could stand alone? |
| Opposite | What does everyone in this field believe, and who loses because of it? |

With the Workflow tool, run `id:idea-generator` with his answers. Without it, start `id:idea-generator` agents, one side each, three or four at a time, then `id:idea-reality-checker` on each idea that survives.

## Cut

1. Merge ideas that solve the same thing for the same person.
2. Drop an idea when nobody he can reach has the problem, when a free tool already does it well, or when it needs a license or money he does not have.
3. Keep three, plus one odd idea that scored badly but surprised you. Say why it is odd.

## Show him

Three ideas, four lines each: who, the pain in their words with its link, what he would build first, what could kill it. Then your pick and one reason. Ask which one to open with `id:think-together`. Save the rest with `id:idea-bank`.

## Rules

- Every pain and competitor has a link that was opened, or the words `ما لقيت`.
- "Everyone" is not a user.
- An idea he cannot test in seven days with people he knows goes to the bank, not to the top three.
- No flattery. If all of them are weak, say so and ask for a better first answer.
