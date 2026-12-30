import json


def local_plugins(repo):
    manifest = json.loads((repo / ".claude-plugin" / "marketplace.json").read_text(encoding="utf-8"))
    return [(entry["name"], repo / entry["source"]) for entry in manifest["plugins"]
            if isinstance(entry["source"], str) and entry["source"].startswith("./plugins")]
