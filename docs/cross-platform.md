# One marketplace, three tools: Claude Code, Codex and Gemini CLI

Claude Code reads `.claude-plugin/marketplace.json` and `plugins/`. Codex and Gemini CLI follow the open [Agent Skills](https://agentskills.io) standard and both scan `.agents/skills/` in the project and `~/.agents/skills/` on your machine. This repo ships the same skills in both places.

## How it works

- Every plugin keeps its source of truth in `plugins/<field>/<plugin>/skills/<skill>/SKILL.md`.
- `scripts/sync_agent_skills.py` writes one folder per skill into `.agents/skills/`, named `<plugin>-<skill>` (the entry skill keeps the plugin's name), with the standard `name` and `description` frontmatter.
- Paths to the plugin's scripts, references, agents and workflows become relative paths back into `plugins/`, so nothing heavy is copied.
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
Add `--entry-only` to install only one entry skill per plugin; Codex warns when the skill list is very long.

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

نفس الإضافات الحين تشتغل في Claude Code وCodex وGemini CLI. Claude يقرأ الإضافات زي ما هي، وCodex وGemini يقرون مجلد `.agents/skills/` اللي يولّده السكربت من نفس الملفات. والهوكس تشتغل في الثلاثة: Claude من ملف الإضافة، وCodex من `.codex/hooks.json`، وGemini من `.gemini/settings.json`. هوكس Codex وGemini تشتغل لما تفتحهم داخل مجلد الماركت بليس نفسه، والأمر `--install` ينسخ المهارات بس بدون الهوكس. كل ما عدّلت مهارة أو هوك، شغّل `python3 scripts/sync_agent_skills.py`، والفحص التلقائي في GitHub ينبهك إذا نسيت.
