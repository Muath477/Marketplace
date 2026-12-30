import json
import os
import re
import shutil
from platform_files import openai_yaml, plugin_servers
from plugin_list import local_plugins

NAME_LIMIT = 64
DESCRIPTION_LIMIT = 1024
PATHS_NOTE = """
> Paths that start with `{root}` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

"""
ADAPTER = """

## On Codex and Gemini CLI

This skill comes from the `{plugin}` plugin. Where it says to run an agent, read `{root}/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `{root}/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
"""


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


def relative(path, here):
    return os.path.relpath(path, here).replace(os.sep, "/")


def resolve_link(plugin, name, plugins, here, all_skills):
    root = plugins[plugin]
    skill_file = root / "skills" / name / "SKILL.md"
    if skill_file.exists():
        return f"`${skill_name(plugin, name)}`" if all_skills or name == plugin else f"`{relative(skill_file, here)}`"
    for folder, suffix in (("workflows", ".js"), ("agents", ".md")):
        if (root / folder / f"{name}{suffix}").exists():
            return f"`{relative(root / folder / (name + suffix), here)}`"
    return f"`{plugin}:{name}`"


def link_skills(body, plugins, here, all_skills):
    pattern = r"`(" + "|".join(re.escape(name) for name in plugins) + r"):([a-z0-9-]+)`"
    return re.sub(pattern, lambda found: resolve_link(found.group(1), found.group(2), plugins, here, all_skills), body)


def fix_relative(body, source_dir, here):
    def rewrite(found):
        path = (source_dir / found.group(0)).resolve()
        return relative(path, here) if path.exists() else found.group(0)
    return re.sub(r"(?:\.\./)+[\w./-]*\w", rewrite, body)


def fill_root(folder, plugin_root):
    for file in folder.rglob("*.md"):
        text = file.read_text(encoding="utf-8")
        if "${CLAUDE_PLUGIN_ROOT}" in text:
            file.write_text(text.replace("${CLAUDE_PLUGIN_ROOT}", relative(plugin_root, file.parent)), encoding="utf-8")


def skill_index(plugin, plugin_root, here):
    lines = ["", "", "## Other skills in this plugin", "", "Read the file of the one that fits the request, then follow it.", ""]
    for skill_file in sorted(plugin_root.glob("skills/*/SKILL.md")):
        if skill_file.parent.name != plugin:
            lines.append(f"- `{skill_file.parent.name}`: `{relative(skill_file, here)}`")
    return "\n".join(lines) if len(lines) > 6 else ""


def copy_folders(skill_file, target, plugin_root):
    for folder in skill_file.parent.iterdir():
        if folder.is_dir():
            shutil.copytree(folder, target / folder.name, dirs_exist_ok=True)
            fill_root(target / folder.name, plugin_root)


def convert_skill(skill_file, plugin, plugin_root, target_root, plugins, all_skills):
    target = target_root / skill_name(plugin, skill_file.parent.name)
    root = relative(plugin_root, target)
    fields, body = split_frontmatter(skill_file.read_text(encoding="utf-8"))
    description = fields.get("description", "").strip('"')[:DESCRIPTION_LIMIT]
    body = fix_relative(body, skill_file.parent, target)
    body = link_skills(body.replace("${CLAUDE_PLUGIN_ROOT}", root), plugins, target, all_skills)
    target.mkdir(parents=True, exist_ok=True)
    copy_folders(skill_file, target, plugin_root)
    index = "" if all_skills else skill_index(plugin, plugin_root, target)
    head = f"---\nname: {target.name}\ndescription: {json.dumps(description, ensure_ascii=False)}\n---\n"
    text = head + PATHS_NOTE.format(root=root) + body.strip() + index + ADAPTER.format(plugin=plugin, root=root)
    (target / "SKILL.md").write_text(text, encoding="utf-8")
    (target / "agents").mkdir(exist_ok=True)
    (target / "agents" / "openai.yaml").write_text(openai_yaml(target.name, description, plugin_servers(plugin_root)), encoding="utf-8")
    return target.name


def build_skills(repo, target_root, all_skills=False):
    plugins = dict(local_plugins(repo))
    made = []
    for plugin, root in plugins.items():
        for skill_file in sorted(root.glob("skills/*/SKILL.md")):
            if all_skills or skill_file.parent.name == plugin:
                made.append(convert_skill(skill_file, plugin, root, target_root, plugins, all_skills))
    return made
