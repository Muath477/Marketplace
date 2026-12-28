import json
from pathlib import Path

import numpy as np

from captions import caption_list, draw_caption
from headline import draw_headline, prepare_headline
from motion import ease_in_out, progress
from say_time import resolve_times
from scene_cards import draw_cards, prepare_cards
from scene_clip import draw_clip, prepare_clip
from scene_draw import draw_drawing, prepare_draw
from scene_end import draw_end, prepare_end
from scene_screen import draw_screen, prepare_screen
from theme import load_theme, readable_accent

DATA = Path(__file__).resolve().parent / "data"
SCENES = {
    "screen": (prepare_screen, draw_screen),
    "clip": (prepare_clip, draw_clip),
    "cards": (prepare_cards, draw_cards),
    "draw": (prepare_draw, draw_drawing),
    "end": (prepare_end, draw_end),
}


def load_clock(project, timeline):
    clock = {}
    for key in ("clock", "beats"):
        if timeline.get(key):
            clock.update(json.loads((project / timeline[key]).read_text(encoding="utf-8")))
    return clock


def load_video(timeline_path, shape, captions_on=True):
    project = timeline_path.resolve().parent
    raw = json.loads(timeline_path.read_text(encoding="utf-8"))
    clock = load_clock(project, raw)
    timeline = resolve_times(raw, clock)
    slots = json.loads((DATA / "formats.json").read_text(encoding="utf-8"))[shape]
    hidden = {scene["headline"]["say"] for scene in timeline["scenes"] if "say" in scene.get("headline", {})}
    captions = caption_list(clock, hidden) if captions_on and timeline.get("captions", True) else []
    return {"project": project, "timeline": timeline, "clock": clock, "slots": slots,
            "theme": load_theme(project), "captions": captions, "ready": {}}


def scene_index(scenes, now):
    for index, scene in enumerate(scenes):
        if now < scene["end"]:
            return index
    return len(scenes) - 1


def scene_theme(scene, theme):
    if scene.get("look") != "inverse":
        return theme
    colors = theme["colors"]
    swapped = {"background": colors["foreground"], "foreground": colors["background"],
               "accent": readable_accent(colors)}
    return {**theme, "colors": {**colors, **swapped}}


def ready_scene(video, index):
    if index not in video["ready"]:
        scene = video["timeline"]["scenes"][index]
        slots, theme = video["slots"], scene_theme(scene, video["theme"])
        prepare = SCENES[scene["type"]][0] if scene["type"] in SCENES else None
        ready = {"scene": prepare(scene, slots, theme, video["project"]) if prepare else None, "headline": None, "theme": theme}
        if scene.get("headline"):
            box = slots["words"] if scene["type"] == "words" else slots["headline"]
            largest = 150 if scene["type"] == "words" else 92
            ready["headline"] = prepare_headline(scene["headline"], box, theme, video["clock"], largest)
        video["ready"][index] = ready
    return video["ready"][index]


def draw_scene(video, index, now):
    scene, ready = video["timeline"]["scenes"][index], ready_scene(video, index)
    width, height = video["slots"]["size"]
    frame = np.full((height, width, 3), ready["theme"]["colors"]["background"], np.uint8)
    if scene["type"] in SCENES:
        SCENES[scene["type"]][1](frame, scene, ready["scene"], now, ready["theme"])
    if ready["headline"]:
        draw_headline(frame, ready["headline"], now)
    return frame


def draw_frame(video, now):
    scenes = video["timeline"]["scenes"]
    index = scene_index(scenes, now)
    frame = draw_scene(video, index, now)
    p = progress(now, scenes[index]["start"], 0.4)
    if scenes[index].get("enter") == "push" and index and p < 1:
        before = draw_scene(video, index - 1, scenes[index]["start"] - 0.001)
        offset = int(frame.shape[0] * ease_in_out(p))
        frame = np.vstack([before, frame])[offset:offset + frame.shape[0]]
    draw_caption(frame, video["captions"], now, video["theme"], video["slots"])
    return frame
