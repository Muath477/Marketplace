---
name: uiux-studio-idea-to-product
description: "Builds a product's interface from the idea: brief, market, platform, direction, tokens, screens, measured checks. Use for: ابنِ لي الواجهة من الفكرة, from idea to UI, build the product UI."
---

# Idea to product

The full build path. Each step uses the skill named; this skill, run by the `studio-lead` agent, only keeps the order and the gates. Pass the brief as `user_constraints` to every ui-ux step.

| Step | Skill or workflow | Gate before the next step |
|---|---|---|
| 1 Brief | `expert-brief` | the user says the brief is right |
| 2 Project and market | `$ui-ux-project-scan`, `$ui-ux-market-now` | `market.md` has live products with links and dates |
| 3 Platform and flows | `$ui-ux-platform-design`, `$ui-ux-flows-and-ia` | screen list and flows with failure paths |
| 4 Direction | `$ui-ux-direction-room`, or `/ui-ux:design` | the user picks one of three directions |
| 5 Tokens | `$ui-ux-design-tokens` | `tokens_check.py` passes in light and dark |
| 6 Build | `../../../plugins/design/ui-ux/workflows/ui-build.js` workflow, or `/ui-ux:build` | `live-check` says ship for each page |
| 7 Second opinion | `second-opinion` | only verified findings left |
| 8 Fix | `/ui-ux:build` or `/ui-ux:polish` | one round for the second-opinion findings, then the final verdict |

## Optional partners by step

Use one only if `pick-tools` shows it installed and the step needs it.

- Step 2: `ui-ux-pro-max` with `--design-system` and the product type, once, for style, palette and font-pair candidates. For an Arabic interface run one more search with `--domain style --rtl` and drop any style marked `caveats`; a `partial` one needs its icons, carousels and charts checked in RTL. Each candidate still needs a live product behind it, or it is dropped.
- Step 5: `ui-ux-pro-max` with `--domain ux` for one rule at a time (contrast, touch size, forms) to check the tokens against.
- Step 6: `ui-ux-pro-max` with `--stack` and the project's stack for one implementation question.
- Step 4: `taste-skill` or `hallmark` to sketch one extra direction to compare, never to replace the three.
- Step 5: `figma` to push the tokens and screens into a Figma file, or `canva` for marketing visuals in the same palette.
- Step 6: `shadcn` when the stack is React with shadcn/ui; `emil` for the one moment that must feel alive.

## Rules

- Stop at every gate the user must decide. Do not choose a direction for them.
- Ask before creating, moving or deleting files in the user's repo, before installing packages, and before any commit.
- When the project already has a UI, switch to `/ui-ux:polish` and keep its theme.

## On Codex and Gemini CLI

This skill comes from the `uiux-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/uiux-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/uiux-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
