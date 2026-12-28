import cv2

from motion import camera_at
from paint import rounded_mask, paste
import numpy as np


def prepare_clip(scene, slots, theme, project):
    path = project / scene["video"]
    reader = cv2.VideoCapture(str(path))
    if not reader.isOpened():
        raise SystemExit(f"cannot open video {path}")
    stage = scene.get("stage", [0, 0, *slots["size"]])
    return {
        "reader": reader,
        "fps": reader.get(cv2.CAP_PROP_FPS) or 30,
        "stage": stage,
        "mask": rounded_mask(stage[2], stage[3], 36) if stage[1] > 0 else None,
        "camera": scene.get("camera", [{"at": scene["start"], "x": 0.5, "y": 0.5, "zoom": 1}]),
        "next": None,
        "picture": None,
    }


def read_frame(ready, number):
    reader = ready["reader"]
    if ready["next"] is None or number < ready["next"] - 1 or number > ready["next"] + 40:
        reader.set(cv2.CAP_PROP_POS_FRAMES, number)
        ready["next"] = number
    while ready["next"] <= number:
        ok, picture = reader.read()
        if not ok:
            break
        ready["picture"] = picture
        ready["next"] += 1
    if ready["picture"] is None:
        raise SystemExit("the clip has no frame at this time, check 'from' and the scene length")
    return ready["picture"]


def cover(picture, camera, width, height):
    scale = max(width / picture.shape[1], height / picture.shape[0]) * camera["zoom"]
    full_width, full_height = picture.shape[1] * scale, picture.shape[0] * scale
    left = min(0, max(width - full_width, width / 2 - camera["x"] * full_width))
    top = min(0, max(height - full_height, height / 2 - camera["y"] * full_height))
    matrix = np.float32([[scale, 0, left], [0, scale, top]])
    return cv2.warpAffine(picture, matrix, (width, height), flags=cv2.INTER_LINEAR)


def draw_clip(frame, scene, ready, now, theme):
    seconds = scene.get("from", 0) + (now - scene["start"]) * scene.get("speed", 1)
    picture = read_frame(ready, int(seconds * ready["fps"]))
    x, y, width, height = ready["stage"]
    shot = cv2.cvtColor(cover(picture, camera_at(ready["camera"], now), width, height), cv2.COLOR_BGR2RGB)
    if ready["mask"] is None:
        frame[y:y + height, x:x + width] = shot
    else:
        paste(frame, np.dstack([shot, ready["mask"]]), x, y)
