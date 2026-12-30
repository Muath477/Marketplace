import json
from pathlib import Path

MARKERS = ("README.md", "package.json", "pyproject.toml", "requirements.txt", "Cargo.toml", "go.mod", "Dockerfile")


def stack_hints(folder):
    hints = []
    package = folder / "package.json"
    if package.exists():
        try:
            names = json.loads(package.read_text(encoding="utf-8")).get("dependencies", {})
            hints += [name for name in ("next", "react", "vue", "fastify", "express") if name in names]
        except json.JSONDecodeError:
            hints.append("package.json unreadable")
    requirements = folder / "requirements.txt"
    if requirements.exists():
        text = requirements.read_text(encoding="utf-8", errors="ignore").lower()
        hints += [name for name in ("fastapi", "flask", "django", "langchain", "langgraph", "crewai") if name in text]
    return hints


def describe_project(folder):
    readme = folder / "README.md"
    excerpt = readme.read_text(encoding="utf-8", errors="ignore")[:600] if readme.exists() else ""
    return {"name": folder.name, "path": str(folder.resolve()),
            "markers": [marker for marker in MARKERS if (folder / marker).exists()],
            "stack_hints": stack_hints(folder), "readme_excerpt": excerpt}


def scan_local_projects(root_dir):
    root = Path(root_dir)
    if not root.exists():
        return {"error": f"Folder not found: {root_dir}", "projects": []}
    folders = [child for child in sorted(root.iterdir()) if child.is_dir() and not child.name.startswith(".")]
    projects = [describe_project(child) for child in folders if any((child / marker).exists() for marker in MARKERS)]
    return {"root": str(root.resolve()), "count": len(projects), "projects": projects}
