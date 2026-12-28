import argparse
from pathlib import Path

import cv2

from compose import load_video
from lint_look import check_contrast, check_zones
from scene_draw import SHAPES

LONGEST_STILL = 3.0
FEWEST_HOLD = 0.3
SHARPEST_SCALE = 1.25
CTA_SECONDS = 2.0


def scene_moments(scene, clock):
    moments = [scene["start"], scene["end"]]
    for key in ("camera", "cursor", "cards", "steps", "lift"):
        for item in scene.get(key, []):
            moments += [item["at"]] + ([item["until"]] if "until" in item else [])
    if "gather" in scene:
        moments.append(scene["gather"])
    headline = scene.get("headline", {})
    if "say" in headline:
        moments += [word["start"] for word in clock["sentences"][headline["say"] - 1]["words"]]
    elif headline:
        moments.append(headline["at"])
    return sorted(moments)


def check_scene(number, scene, clock):
    problems = []
    if scene["type"] != "clip":
        moments = scene_moments(scene, clock)
        still = max(b - a for a, b in zip(moments, moments[1:]))
        if still > LONGEST_STILL and scene["type"] != "end":
            problems.append(("warn", f"scene {number}: nothing new happens for {still:.1f}s"))
    if scene["type"] == "end" and scene["end"] - scene["start"] < CTA_SECONDS:
        problems.append(("block", f"scene {number}: the end card needs at least {CTA_SECONDS}s"))
    return problems


def check_camera(number, scene, project, stage_width):
    problems, keys = [], scene.get("camera", [])
    for before, after in zip(keys, keys[1:]):
        hold = after["at"] - before["at"] - before.get("for", 0.6)
        if hold < FEWEST_HOLD:
            problems.append(("warn", f"scene {number}: camera leaves after a {hold:.2f}s hold at {after['at']:.1f}s"))
    if scene["type"] == "screen" and keys:
        width = cv2.imread(str(project / scene["image"])).shape[1]
        scale = stage_width / width * max(key["zoom"] for key in keys)
        if scale > SHARPEST_SCALE:
            problems.append(("block", f"scene {number}: zoom stretches the capture {scale:.2f}x and it will blur, capture at a higher scale"))
    for click in [move for move in scene.get("cursor", []) if move.get("click")]:
        for key in keys[1:]:
            if key["at"] - 0.1 < click["at"] < key["at"] + key.get("for", 0.6):
                problems.append(("warn", f"scene {number}: the camera moves during the click at {click['at']:.1f}s"))
    return problems


def check_steps(number, scene):
    problems = []
    for step in scene.get("steps", []):
        if step.get("shape") not in SHAPES:
            problems.append(("block", f"scene {number}: a drawing step needs \"shape\": one of {', '.join(SHAPES)}"))
    return problems


def check_order(scenes):
    problems = []
    if abs(scenes[0]["start"]) > 0.01:
        problems.append(("block", "the first scene must start at 0"))
    for number, (before, after) in enumerate(zip(scenes, scenes[1:]), 2):
        if abs(after["start"] - before["end"]) > 0.02:
            problems.append(("block", f"scene {number} starts at {after['start']} but scene {number - 1} ends at {before['end']}"))
    first = scenes[0].get("headline", {})
    if first.get("at", 0) > 0.5:
        problems.append(("warn", "the opening words arrive after 0.5s"))
    product = next((s["start"] for s in scenes if s["type"] in ("screen", "clip", "cards")), None)
    if product is None or product > 8:
        problems.append(("warn", "the product is not on screen in the first 8 seconds"))
    if scenes[-1]["type"] != "end":
        problems.append(("warn", "there is no end card with one action"))
    return problems


def find_problems(timeline_path, shape, platforms):
    video = load_video(timeline_path, shape)
    scenes = video["timeline"]["scenes"]
    problems = check_order(scenes)
    for number, scene in enumerate(scenes, 1):
        problems += check_scene(number, scene, video["clock"])
        problems += check_steps(number, scene)
        problems += check_contrast(number, scene, video["theme"])
        problems += check_camera(number, scene, video["project"], video["slots"]["stage"][2])
    kind = {"9x16": "organic", "9x16-ad": "paid"}.get(shape)
    return problems + (check_zones(video["slots"], platforms, kind) if kind else [])


def main():
    parser = argparse.ArgumentParser(description="check a timeline against the motion rules before rendering")
    parser.add_argument("timeline", type=Path)
    parser.add_argument("--shape", default="9x16")
    parser.add_argument("--platforms", default="tiktok,reels,shorts,snapchat")
    args = parser.parse_args()
    problems = find_problems(args.timeline, args.shape, args.platforms.split(","))
    for level, text in problems:
        print(f"{level:<6}{text}")
    blocks = sum(level == "block" for level, _ in problems)
    print(f"{'FAIL' if blocks else 'PASS'}: {blocks} blocks, {len(problems) - blocks} warnings")
    raise SystemExit(1 if blocks else 0)


if __name__ == "__main__":
    main()
