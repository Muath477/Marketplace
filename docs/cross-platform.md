# One marketplace, three tools: Claude Code, Codex and Gemini CLI

Claude Code reads `.claude-plugin/marketplace.json` and `plugins/`. Codex and Gemini CLI follow the open [Agent Skills](https://agentskills.io) standard and both scan `.agents/skills/` in the project and `~/.agents/skills/` on your machine. This repo ships the same skills in both places.

## How it works

- Every plugin keeps its source of truth in `plugins/<field>/<plugin>/skills/<skill>/SKILL.md`.
- `scripts/sync_agent_skills.py` writes the 26 entry skills into `.agents/skills/`, one per plugin, with the standard `name` and `description` frontmatter. Codex shortens its skill list at startup once the names and descriptions pass about 2% of the context (around 8,000 characters); the 26 entries take about 5,000.
- Each entry skill ends with the list of the plugin's other skills and their paths in `plugins/`, so Codex and Gemini read a sub-skill when the request needs it.
- `--all` writes every skill instead (`<plugin>-<skill>`, about 350 folders), for tools with no such limit.
- Paths to the plugin's scripts, references, agents and workflows become relative paths back into `plugins/`, so nothing heavy is copied. A note at the top of each skill says they are relative to the skill's folder, to turn them into absolute paths before running a command, and what to do if the folder is missing.
- A skill copied alone (for example `gemini skills install <repo> --path .agents/skills/poster`) has no `plugins/` folder beside it, so its scripts are missing. Clone the repo and use `--install` instead: it writes absolute paths to your clone.
- Each generated skill ends with a short note for Codex and Gemini: an agent becomes a file to read and follow, a workflow becomes phases to follow in order.
- Every generated skill also gets `agents/openai.yaml` for Codex: a display name, a short description, a starter prompt and the MCP servers it needs.
- Claude-only parts stay in the plugins: subagents, workflows run by Claude, `plugin.json` and each plugin's `hooks/hooks.json`.

## Hooks on each tool

Two plugins ship hooks: human-voice loads your writing style when a session starts, and prompt-engineering adds beginner guidance when a message mentions prompts. Each tool gets its own light file, generated from the plugin's `hooks/hooks.json`:

| Tool | File | Events |
|---|---|---|
| Claude Code | `plugins/*/*/hooks/hooks.json` | SessionStart, UserPromptSubmit |
| Codex | `.codex/hooks.json` | SessionStart, UserPromptSubmit |
| Gemini CLI | `.gemini/settings.json` | SessionStart, BeforeAgent |

Gemini CLI reads hook output only as JSON, so `scripts/gemini_hook.mjs` runs the same hook script and wraps its text as `additionalContext`. Codex asks you to trust new hooks the first time; run `/hooks` to review them. These hook files are project files: the hooks run when Codex or Gemini CLI is started inside this cloned repo, and `--install` copies skills only, not hooks.

## Use it

### Codex
```bash
git clone https://github.com/Muath477/marketplace
cd marketplace
codex
```
Codex picks up `.agents/skills/` in the repo. Call a skill with `$portfolio-studio` or `/skills`, or let Codex choose it from the description.

To use the skills in any folder:
```bash
python3 scripts/sync_agent_skills.py --install ~/.agents/skills
```
Add `--all` to install every skill, not only the 26 entries.

### Gemini CLI
Gemini CLI reads `.agents/skills/` in the workspace (it takes precedence over `.gemini/skills/`) and `~/.agents/skills/`. Use the same `--install` command, or link the folder:
```bash
gemini skills link .agents/skills
```

### MCP tools
Several plugins ship MCP servers. Print the settings for your clone:
```bash
python3 scripts/sync_agent_skills.py --mcp codex    # paste into ~/.codex/config.toml
python3 scripts/sync_agent_skills.py --mcp gemini   # merge into ~/.gemini/settings.json
```

## Keep it in sync

After changing any plugin skill:
```bash
python3 scripts/sync_agent_skills.py
```
The `agent-skills` GitHub Action runs `--check` on every pull request and fails when `.agents/skills/`, `.codex/hooks.json` or `.gemini/settings.json` is out of date.

## بالعربي

نفس الإضافات الحين تشتغل في Claude Code وCodex وGemini CLI. في `.agents/skills/` المداخل الـ 26 بس عشان Codex ما يقص القائمة، وكل مدخل يدل على مهاراته الفرعية داخل `plugins/`. والمهارة تحتاج الريبو كامل: لا تثبتها لحالها، استخدم `--install`. Claude يقرأ الإضافات زي ما هي، وCodex وGemini يقرون مجلد `.agents/skills/` اللي يولّده السكربت من نفس الملفات. والهوكس تشتغل في الثلاثة: Claude من ملف الإضافة، وCodex من `.codex/hooks.json`، وGemini من `.gemini/settings.json`. هوكس Codex وGemini تشتغل لما تفتحهم داخل مجلد الماركت بليس نفسه، والأمر `--install` ينسخ المهارات بس بدون الهوكس. كل ما عدّلت مهارة أو هوك، شغّل `python3 scripts/sync_agent_skills.py`، والفحص التلقائي في GitHub ينبهك إذا نسيت.
