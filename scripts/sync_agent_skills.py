import argparse
import filecmp
import json
import re
import shutil
import sys
import tempfile
from pathlib import Path

from agent_skills import build_skills
from platform_files import write_platform_files
from plugin_list import local_plugins

REPO = Path(__file__).resolve().parent.parent
TARGET = REPO / ".agents" / "skills"


HOOK_FILES = [".codex/hooks.json", ".gemini/settings.json"]


def file_changed(fresh_root, name):
    current = REPO / name
    return not current.exists() or not filecmp.cmp(fresh_root / name, current, shallow=False)


def same_tree(first, second):
    compare = filecmp.dircmp(first, second)
    if compare.left_only or compare.right_only or compare.diff_files or compare.funny_files:
        return False
    return all(same_tree(first / name, second / name) for name in compare.common_dirs)


def sync(all_skills):
    shutil.rmtree(TARGET, ignore_errors=True)
    made = build_skills(REPO, TARGET, all_skills)
    write_platform_files(REPO, REPO)
    print(f"{len(made)} skills written to .agents/skills, hooks written to .codex and .gemini")


def check(all_skills):
    with tempfile.TemporaryDirectory(dir=REPO) as folder:
        fresh = Path(folder) / "skills"
        build_skills(REPO, fresh, all_skills)
        write_platform_files(REPO, Path(folder))
        stale = any(file_changed(Path(folder), name) for name in HOOK_FILES)
        if stale or not TARGET.exists() or not same_tree(fresh, TARGET):
            sys.exit(".agents/skills or the hook files are out of date. Run: python3 scripts/sync_agent_skills.py")
    print(".agents/skills is up to date")


def point_to_repo(skill_folder):
    for file in skill_folder.rglob("*.md"):
        text = file.read_text(encoding="utf-8")
        file.write_text(re.sub(r"(\.\./)+plugins/", f"{REPO.as_posix()}/plugins/", text), encoding="utf-8")


def install(destination, all_skills):
    destination = Path(destination).expanduser()
    with tempfile.TemporaryDirectory(dir=REPO) as folder:
        staging = Path(folder) / "skills"
        made = build_skills(REPO, staging, all_skills)
        for name in made:
            point_to_repo(staging / name)
            shutil.copytree(staging / name, destination / name, dirs_exist_ok=True)
    print(f"{len(made)} skills installed into {destination}")


def mcp_servers():
    servers = {}
    for plugin, root in local_plugins(REPO):
        config = root / ".mcp.json"
        if config.exists():
            text = config.read_text(encoding="utf-8").replace("${CLAUDE_PLUGIN_ROOT}", root.resolve().as_posix())
            servers.update(json.loads(text).get("mcpServers", {}))
    return servers


def print_mcp(platform):
    servers = {name: spec for name, spec in mcp_servers().items() if "command" in spec}
    if platform == "gemini":
        print(json.dumps({"mcpServers": servers}, indent=2))
        return
    for name, spec in servers.items():
        print(f"[mcp_servers.{name}]\ncommand = {json.dumps(spec['command'])}\nargs = {json.dumps(spec.get('args', []))}\n")


def main():
    parser = argparse.ArgumentParser(description="Share the marketplace skills with Codex and Gemini CLI through .agents/skills")
    parser.add_argument("--check", action="store_true", help="fail if .agents/skills is out of date")
    parser.add_argument("--install", metavar="DIR", help="copy the skills into DIR, for example ~/.agents/skills")
    parser.add_argument("--mcp", choices=["codex", "gemini"], help="print the MCP server settings for this clone")
    parser.add_argument("--all", dest="all_skills", action="store_true", help="every skill, not only the entry skill of each plugin")
    args = parser.parse_args()
    if args.mcp:
        print_mcp(args.mcp)
    elif args.install:
        install(args.install, args.all_skills)
    elif args.check:
        check(args.all_skills)
    else:
        sync(args.all_skills)


if __name__ == "__main__":
    main()
