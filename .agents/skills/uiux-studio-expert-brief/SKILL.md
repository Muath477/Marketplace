---
name: uiux-studio-expert-brief
description: "Writes the one-page design brief from a project idea, asking only the questions that change the design. Use for: brief, اكتب البريف, فهمني الفكرة كمصمم, design brief."
---

# Expert brief

Turns an idea into `docs/design/BRIEF.md`, the page the studio hands to each later step.

## Steps

1. Read what exists: the user's message, the repo README, `project_profile.md`, `docs/design/*`. If the project is the user's own and no profile exists, run `$ui-ux-project-scan` first.
2. Follow `../../../plugins/design/uiux-studio/references/expert-mode.md`. Ask at most three questions from its list, one at a time, each with your recommended answer. Skip any the files already answer.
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
4. Show the brief and ask once whether it is right. Change only what the user corrects.

## Rules

- No line the user did not say or the files do not show. Guesses go under Open questions.
- Ask before writing into the user's repo. Without a yes, keep it at `ui-reports/BRIEF.md` in the scratch folder, and look in both places next time.

## On Codex and Gemini CLI

This skill comes from the `uiux-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/uiux-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/uiux-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
