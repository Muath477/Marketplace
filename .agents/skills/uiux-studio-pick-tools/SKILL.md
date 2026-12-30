---
name: uiux-studio-pick-tools
description: "Shows which plugins of this marketplace are installed, what each adds to this project, and which to add or leave off. Use for: وش أنزّل, وش البلقنات المناسبة, which design plugins, pick tools."
---

# Pick tools

## Steps

1. Run `claude plugin list --json` and read which plugins from this marketplace are installed and enabled. If the command is not available, ask the user to run `/plugin` and paste the list.
2. Read the project: stack (`package.json`, framework), platform, and whether a UI exists.
3. Compare with `../../../plugins/design/uiux-studio/references/partners.md` and answer in three short lists:
   - **Keep:** installed and useful here, with one line each.
   - **Add:** at most three, each with why and its install line, `/plugin install <name>@muath-uiux`.
   - **Leave off:** installed but likely to clash here, such as a second look generator.

## Default packs

| Project | Install |
|---|---|
| any | `ui-ux`, `uiux-studio` |
| web product or landing page | add `impeccable`, `web-quality-skills` |
| React with shadcn/ui | add `shadcn` |
| mobile app | add `ui-design` |
| works in Figma or Canva | add `figma` or `canva` |
| public service or a strict accessibility need | add `accessibility-agents` for the pass, then turn it off |

## Rules

- Recommend, never install. Installing is the user's step.
- One look generator at a time.

## On Codex and Gemini CLI

This skill comes from the `uiux-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/uiux-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/uiux-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
