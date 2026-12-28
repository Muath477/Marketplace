---
name: research-brief
description: "Step 1: settles the question, the depth and the channels of a research. Use for: بريف البحث, وش المطلوب بالبحث, حدد نطاق البحث, research brief, scope the research."
---

# Research brief

Stage 1. Output: `research/<slug>/brief.md`. Create the folder and `state.md` first.

## Steps

1. Read the request and anything attached. If the subject is one of his own projects, read its `project_profile.md` when one exists.
2. Infer every field you can and write the inference down so it is cheap to correct.
3. Ask only what changes the research, in one round of at most four questions with two to four options each, using the question tool. When he is not there, take the most reasonable reading and say which.
4. Write the scope card and wait for his approval.

## Scope card

```markdown
# Research brief: <slug>
Date: <date>

## Question (one sentence)
## Decision it feeds (what he will do with the answer)
## Depth (quick: one angle, 3 to 5 sources | standard: 3 to 5 angles | deep: 5 or more angles plus a second verification pass)
## Channels allowed (web, GitHub, public social, docs, his connected apps)
## Out of scope
## Must-answer sub-questions (three to six)
## Language and format of the report
## Deadline
```

## Rules

- A question that cannot be answered by looking (an opinion, a prediction) is rewritten into what can be checked, and he approves the rewrite.
- Depth defaults to standard. Quick is used only when he says brief or quick.
- Channels default to web only; GitHub and social are added when the question needs them or he names them.
- Add no sub-question he did not imply; extra ones go to him as questions.
