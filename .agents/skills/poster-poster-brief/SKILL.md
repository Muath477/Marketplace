---
name: poster-poster-brief
description: "Step 1: a one-page brief for a poster. Use for: بريف البوستر, وش المطلوب بالبوستر, poster brief, what should the poster say."
---

# Poster brief

Write `posters/<slug>/brief.md` so every later stage works from facts, not guesses.

## Steps

1. `mood.md` already holds the feeling, the scene and the place: copy them, never ask again. If `project_profile.md` is in the poster folder, it is the main source: facts, brand, image and the one action start from it, and you ask only about its Gaps. Read the request and everything he attached (logo, photos, an earlier poster, a flyer text, a link).
2. Classify the poster with `../../../plugins/content/poster/references/poster-types.md`. That row names the one action and the must-say facts.
3. Pull every fact already given. Mark each missing must-say fact.
4. Ask only for missing facts, in one round of at most three questions, with AskUserQuestion. Put a recommended default first in each. Ask only what you cannot infer: missing facts, where it will be shown (print or social, and which size), and the register. If he is not present, apply the defaults instead and list them as assumptions.
5. Apply these defaults when unsaid: indoor notice A3 portrait, hall or stand A2 portrait, online post `instagram-post`, Arabic in plain Modern Standard unless the topic is youth or casual, western digits, no QR unless there is a URL or sign-up.
6. Write the brief with the template below and run `poster_flow.py done`.
7. Tell him in Arabic, in five lines or fewer, what the poster will say and do, and ask for his yes. Approve only after he agrees.

## Template

```
# Poster brief
Topic:
Type:
The one action:
Audience:
Where it is shown:
Size and orientation:
Viewing distance:
Language and register:
Must-have facts, verbatim:
- 
Brand (colours, logo file, fonts):
Tone:
Image: provided / none / needs sourcing
Do not include:
Print (copies, printer, deadline):
Assumptions:
```

## Rules

- Facts are copied word for word from what he gave. Never round a price, convert a date or fix a name without asking.
- One action only. If he names two, ask which one the poster is for.
- Sizes come from `../../../plugins/content/poster/references/print-specs.md`; a custom size is allowed.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
