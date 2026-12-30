import json
import re
import shlex

from plugin_list import local_plugins

GEMINI_EVENTS = {"SessionStart": "SessionStart", "UserPromptSubmit": "BeforeAgent"}
REPO_ROOT = "$(git rev-parse --show-toplevel)"


def plugin_servers(plugin_root):
    config = plugin_root / ".mcp.json"
    if not config.exists():
        return []
    servers = json.loads(config.read_text(encoding="utf-8")).get("mcpServers", {})
    return [(name, "streamable_http" if "url" in spec else "stdio") for name, spec in servers.items()]


def short_text(text, limit):
    first = re.split(r"(?<=[.!?:])\s", text.strip(), maxsplit=1)[0]
    return first if len(first) <= limit else first[: limit - 3].rstrip() + "..."


def openai_yaml(skill_name, description, servers):
    title = skill_name.replace("-", " ").title()
    lines = ["interface:", f"  display_name: {json.dumps(title)}",
             f"  short_description: {json.dumps(short_text(description, 64), ensure_ascii=False)}",
             f"  default_prompt: {json.dumps(f'Use ${skill_name} for this task.')}"]
    if servers:
        lines.append("dependencies:\n  tools:")
        for server, transport in servers:
            lines += ['    - type: "mcp"', f"      value: {json.dumps(server)}",
                      f'      description: "{server} tools from the plugin"', f'      transport: "{transport}"']
    return "\n".join(lines) + "\n"


def command_part(part, plugin_path):
    if "${CLAUDE_PLUGIN_ROOT}" not in part:
        return part
    return '"' + part.replace("${CLAUDE_PLUGIN_ROOT}", f"{REPO_ROOT}/{plugin_path}") + '"'


def group_commands(groups, plugin_path):
    commands = []
    for group in groups:
        for hook in group["hooks"]:
            parts = shlex.split(hook["command"]) + hook.get("args", [])
            commands.append(" ".join(command_part(part, plugin_path) for part in parts))
    return commands


def plugin_hooks(repo):
    found = []
    for plugin, root in local_plugins(repo):
        config = root / "hooks" / "hooks.json"
        if not config.exists():
            continue
        plugin_path = root.relative_to(repo).as_posix()
        for event, groups in json.loads(config.read_text(encoding="utf-8"))["hooks"].items():
            found += [(plugin, event, command) for command in group_commands(groups, plugin_path)]
    return found


def codex_hooks(repo):
    events = {}
    for plugin, event, command in plugin_hooks(repo):
        hook = {"type": "command", "command": command, "statusMessage": f"Loading {plugin}"}
        events.setdefault(event, []).append({"hooks": [hook]})
    return {"hooks": events}


def gemini_settings(repo):
    events = {}
    for plugin, event, command in plugin_hooks(repo):
        if event not in GEMINI_EVENTS:
            continue
        wrapper = f'"{REPO_ROOT}/scripts/gemini_hook.mjs"'
        hook = {"type": "command", "name": plugin, "timeout": 10000, "command": f"node {wrapper} {command}"}
        events.setdefault(GEMINI_EVENTS[event], []).append({"hooks": [hook]})
    return {"hooks": events}


def write_platform_files(repo, out_root):
    for folder, name, data in ((".codex", "hooks.json", codex_hooks(repo)), (".gemini", "settings.json", gemini_settings(repo))):
        (out_root / folder).mkdir(parents=True, exist_ok=True)
        (out_root / folder / name).write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
