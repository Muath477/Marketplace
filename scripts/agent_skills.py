import json
import os
import re
import shutil
from pathlib import Path

NAME_LIMIT = 64
DESCRIPTION_LIMIT = 1024
ADAPTER = """

## On Codex and Gemini CLI

This skill comes from the `{plugin}` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `{root}/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `{root}/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${{plugin}}-${{skill}}`. MCP tools are listed in `docs/cross-platform.md`.
"""


def local_plugins(repo):
    manifest = json.loads((repo / ".claude-plugin" / "marketplace.json").read_text(encoding="utf-8"))
    return [(entry["name"], repo / entry["source"]) for entry in manifest["plugins"]
            if isinstance(entry["source"], str) and entry["source"].startswith("./plugins")]


def skill_name(plugin, skill):
    name = plugin if skill == plugin else f"{plugin}-{skill}"
    name = re.sub(r"-+", "-", re.sub(r"[^a-z0-9-]", "-", name.lower())).strip("-")
    return name[:NAME_LIMIT].rstrip("-")


def split_frontmatter(text):
    match = re.match(r"^---\n(.*?)\n---\n?", text, re.S)
    if not match:
        return {}, text
    fields = {}
    for line in match.group(1).splitlines():
        key, _, value = line.partition(":")
        if key.strip() and not line.startswith(" "):
            fields[key.strip()] = value.strip()
    return fields, text[match.end():]


def resolve_link(plugin, name, plugins, here):
    root = plugins[plugin]
    if (root / "skills" / name / "SKILL.md").exists():
        return f"`${skill_name(plugin, name)}`"
    for folder, suffix in (("workflows", ".js"), ("agents", ".md")):
        if (root / folder / f"{name}{suffix}").exists():
            return f"`{os.path.relpath(root / folder / (name + suffix), here).replace(os.sep, '/')}`"
    return f"`{plugin}:{name}`"


def link_skills(body, plugins, here):
    pattern = r"`(" + "|".join(re.escape(name) for name in plugins) + r"):([a-z0-9-]+)`"
    return re.sub(pattern, lambda found: resolve_link(found.group(1), found.group(2), plugins, here), body)


def fill_root(folder, plugin_root):
    for file in folder.rglob("*.md"):
        text = file.read_text(encoding="utf-8")
        if "${CLAUDE_PLUGIN_ROOT}" in text:
            relative = os.path.relpath(plugin_root, file.parent).replace(os.sep, "/")
            file.write_text(text.replace("${CLAUDE_PLUGIN_ROOT}", relative), encoding="utf-8")


def convert_skill(skill_file, plugin, plugin_root, target_root, plugins):
    target = target_root / skill_name(plugin, skill_file.parent.name)
    relative_root = os.path.relpath(plugin_root, target).replace(os.sep, "/")
    fields, body = split_frontmatter(skill_file.read_text(encoding="utf-8"))
    description = fields.get("description", "").strip('"')[:DESCRIPTION_LIMIT]
    body = link_skills(body.replace("${CLAUDE_PLUGIN_ROOT}", relative_root), plugins, target)
    target.mkdir(parents=True, exist_ok=True)
    for folder in skill_file.parent.iterdir():
        if folder.is_dir():
            shutil.copytree(folder, target / folder.name, dirs_exist_ok=True)
            fill_root(target / folder.name, plugin_root)
    head = f"---\nname: {target.name}\ndescription: {json.dumps(description, ensure_ascii=False)}\n---\n"
    (target / "SKILL.md").write_text(head + body.rstrip() + ADAPTER.format(plugin=plugin, root=relative_root), encoding="utf-8")
    return target.name


def build_skills(repo, target_root, entry_only=False):
    plugins = dict(local_plugins(repo))
    made = []
    for plugin, root in plugins.items():
        for skill_file in sorted(root.glob("skills/*/SKILL.md")):
            if entry_only and skill_file.parent.name != plugin:
                continue
            made.append(convert_skill(skill_file, plugin, root, target_root, plugins))
    return made
