---
name: github-project-board
description: "Turns a plan into a GitHub Project board with issues. Use for: سو بورد للمشروع, حط المهام في GitHub Projects, خطة بمهام, project board, GitHub Projects."
---

# Project board

## Steps

0. Projects use GraphQL only. If this session blocks GraphQL, say so, prepare the task list and the exact commands below, and let him run them on his machine, or fall back to issues with labels.
1. Check the scope. The token needs `project`. If `gh project list --owner @me` fails for that reason, tell him to run `gh auth refresh -s project` himself.
2. Turn the plan into tasks: one task per outcome he can verify, each with a title and a one-line done condition. Show the list in Arabic and wait for his yes before creating anything.
3. Create the issues in the right repository: `gh issue create --repo OWNER/NAME --title "..." --body-file task.md`, one per task, after his yes.
4. Create the board: `gh project create --owner @me --title "..."`, then read its number with `gh project list --owner @me`.
5. Add the issues: `gh project item-add NUMBER --owner @me --url ISSUE_URL`.
6. Set the status of items. Read the fields with `gh project field-list NUMBER --owner @me` and edit with `gh project item-edit` using the item and field ids from `gh project item-list NUMBER --owner @me --format json`.
7. Link the board to the repository from the project's settings page if he wants it on the repository; say that this is a page step for him.
8. Show the final board as a table: item, status, link.

## Rules

- Few columns: Todo, In progress, Done. No extra fields unless he asks.
- No task he did not ask for. Ideas outside the plan go in a short list at the end, not on the board.
- Issue and board text carries no AI mention.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
