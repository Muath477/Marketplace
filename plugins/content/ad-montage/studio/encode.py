import multiprocessing
import subprocess
import tempfile
from pathlib import Path

import cv2

from compose import draw_frame, load_video

FPS = 30


def encoder(path, size, fps):
    command = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{size[0]}x{size[1]}",
               "-r", str(fps), "-i", "-", "-c:v", "libx264", "-preset", "fast", "-crf", "17", "-threads", "1",
               "-vf", "scale=out_color_matrix=bt709:out_range=tv",
               "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", str(path)]
    return subprocess.Popen(command, stdin=subprocess.PIPE)


def render_part(job):
    timeline_path, shape, captions_on, fps, first, last, path = job
    cv2.setNumThreads(1)
    video = load_video(timeline_path, shape, captions_on)
    process = encoder(path, video["slots"]["size"], fps)
    for number in range(first, last):
        process.stdin.write(draw_frame(video, number / fps).tobytes())
    process.stdin.close()
    if process.wait():
        raise SystemExit(f"ffmpeg failed on {path}")
    return path


def join_parts(parts, sound, start, seconds, out):
    list_file = parts[0].parent / "parts.txt"
    list_file.write_text("".join(f"file '{part.as_posix()}'\n" for part in parts), encoding="utf-8")
    command = ["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file)]
    if sound:
        command += ["-ss", str(start), "-i", str(sound), "-af", "apad", "-c:a", "aac", "-b:a", "192k", "-ar", "48000"]
    command += ["-c:v", "copy", "-t", f"{seconds:.3f}", "-movflags", "+faststart", str(out)]
    subprocess.run(command, check=True)


def render(timeline_path, shape, out, start=0.0, end=None, captions_on=True, fps=FPS):
    video = load_video(timeline_path, shape, captions_on)
    end = min(end or 1e9, video["timeline"]["scenes"][-1]["end"])
    first, last = round(start * fps), round(end * fps)
    workers = max(1, min(multiprocessing.cpu_count(), (last - first) // 30))
    marks = [first + (last - first) * i // workers for i in range(workers + 1)]
    sound = video["timeline"].get("sound")
    with tempfile.TemporaryDirectory() as folder:
        paths = [Path(folder) / f"part-{i:02}.mp4" for i in range(workers)]
        jobs = [(timeline_path, shape, captions_on, fps, marks[i], marks[i + 1], paths[i]) for i in range(workers)]
        with multiprocessing.Pool(workers) as pool:
            pool.map(render_part, jobs)
        join_parts(paths, video["project"] / sound if sound else None, start, (last - first) / fps, out)
    return video
