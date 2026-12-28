import json
import sys
from datetime import datetime
from pathlib import Path

STAGES = [
    {"name": "research", "owners": ["montage-script"], "gate": False},
    {"name": "proposal", "owners": ["montage-manager"], "gate": True},
    {"name": "script", "owners": ["montage-script"], "gate": True},
    {"name": "scene_plan", "owners": ["montage-storyboard"], "gate": True},
    {"name": "assets", "owners": ["montage-assets", "montage-sound"], "gate": True},
    {"name": "edit", "owners": ["montage-edit"], "gate": False},
    {"name": "compose", "owners": ["montage-captions", "montage-sound"], "gate": False},
    {"name": "audit", "owners": ["ad-audit"], "gate": False},
    {"name": "publish", "owners": ["montage-manager"], "gate": True},
]

REQUIRED_HEADINGS = ["## Result", "## Exit criteria", "## Open issues"]
MAX_REVISIONS = 2
DEFAULT_BUDGET = 10.0
SINGLE_ACTION_LIMIT = 0.5


def crew_dir(project):
    return Path.cwd() / "projects" / project / "crew"


def state_path(project):
    return crew_dir(project) / "state.json"


def handoff_path(project, stage, role):
    return crew_dir(project) / "handoffs" / f"{stage}-{role}.md"


def new_state(project, budget):
    stages = []
    for stage in STAGES:
        stages.append(
            {
                "name": stage["name"],
                "owners": stage["owners"],
                "gate": stage["gate"],
                "status": "pending",
                "revisions": 0,
                "handed_off": [],
                "approval": "",
            }
        )
    return {"project": project, "budget": budget, "spent": 0.0, "stages": stages, "log": []}


def load_state(project):
    path = state_path(project)
    if not path.exists():
        sys.exit(f"no crew state for {project}, run: crew.py init {project}")
    return json.loads(path.read_text(encoding="utf-8"))


def save_state(project, state):
    path = state_path(project)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")


def add_log(state, text):
    state["log"].append({"time": datetime.now().isoformat(timespec="seconds"), "text": text})


def find_stage(state, name):
    for stage in state["stages"]:
        if stage["name"] == name:
            return stage
    names = ", ".join(stage["name"] for stage in state["stages"])
    sys.exit(f"unknown stage {name}, use one of: {names}")


def previous_stage(state, name):
    names = [stage["name"] for stage in state["stages"]]
    position = names.index(name)
    return state["stages"][position - 1] if position > 0 else None


def missing_headings(text):
    return [heading for heading in REQUIRED_HEADINGS if heading not in text]
