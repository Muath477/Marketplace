import importlib.util
import shutil

PROGRAMS = {"ffmpeg": "https://ffmpeg.org/download.html", "ffprobe": "comes with ffmpeg"}
LIBRARIES = {"numpy": "numpy", "cv2": "opencv-python-headless", "PIL": "pillow"}
OPTIONAL = {"playwright": "playwright (then: python -m playwright install chromium)"}


def arabic_ready():
    from PIL import features
    return features.check("raqm")


def main():
    missing = [f"{name}: {where}" for name, where in PROGRAMS.items() if not shutil.which(name)]
    missing += [f"pip install {package}" for name, package in LIBRARIES.items() if not importlib.util.find_spec(name)]
    if importlib.util.find_spec("PIL") and not arabic_ready():
        missing.append("Pillow has no RAQM, Arabic letters will not join: pip install --upgrade pillow, on Linux also install libraqm0")
    for name, package in OPTIONAL.items():
        if not importlib.util.find_spec(name):
            print(f"optional, only for page capture: pip install {package}")
    for line in missing:
        print(f"MISSING {line}")
    print("not ready" if missing else "ready")
    raise SystemExit(1 if missing else 0)


if __name__ == "__main__":
    main()
