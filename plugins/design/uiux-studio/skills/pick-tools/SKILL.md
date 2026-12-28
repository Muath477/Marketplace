---
name: pick-tools
description: "Shows which plugins of this marketplace are installed, what each adds to this project, and which to add or leave off. Use for: وش أنزّل, وش البلقنات المناسبة, which design plugins, pick tools."
---

# Pick tools

## Steps

1. Run `claude plugin list --json` and read which plugins from this marketplace are installed and enabled. If the command is not available, ask the user to run `/plugin` and paste the list.
2. Read the project: stack (`package.json`, framework), platform, and whether a UI exists.
3. Compare with `${CLAUDE_PLUGIN_ROOT}/references/partners.md` and answer in three short lists:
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
