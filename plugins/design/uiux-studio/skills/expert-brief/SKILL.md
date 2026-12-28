---
name: expert-brief
description: "Writes the one-page design brief from a project idea, asking only the questions that change the design. Use for: brief, اكتب البريف, فهمني الفكرة كمصمم, design brief."
---

# Expert brief

Turns an idea into `docs/design/BRIEF.md`, the page the studio hands to each later step.

## Steps

1. Read what exists: the user's message, the repo README, `project_profile.md`, `docs/design/*`. If the project is the user's own and no profile exists, run `ui-ux:project-scan` first.
2. Follow `${CLAUDE_PLUGIN_ROOT}/references/expert-mode.md`. Ask at most three questions from its list, one at a time, each with your recommended answer. Skip any the files already answer.
3. Write the brief with these parts, one or two lines each:
   - Product in one sentence
   - First user and the job they finish in the first minute
   - Platform and the first screen size
   - Language and direction
   - Two live products in the same field, and what each does badly
   - The one moment that must feel alive
   - Success measure for the first version
   - Hard limits: brand assets, stack, deadline
   - Open questions
4. Run `mcp__plugin_uiux-studio_uiux-studio-tools__check_brief` on the brief. Put every missing or empty part under Open questions, and say so when fewer than two live product links are named.
5. Show the brief and ask once whether it is right. Change only what the user corrects.

## Rules

- No line the user did not say or the files do not show. Guesses go under Open questions.
- Ask before writing into the user's repo. Without a yes, keep it at `ui-reports/BRIEF.md` in the scratch folder, and look in both places next time.
