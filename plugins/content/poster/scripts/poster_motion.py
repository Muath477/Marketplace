import argparse
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from playwright.sync_api import sync_playwright

from poster_page import open_poster, poster_box

FPS = 30
STARTS_AT = 0.5
STEP = 0.22
ENTER_SECONDS = 0.45
LEAVE_SECONDS = 0.5

SET_FRAME = """
([now, length, mode, timing]) => {
    const poster = document.querySelector('.poster');
    const clamp = value => Math.max(0, Math.min(1, value));
    const soft = value => 1 - Math.pow(1 - value, 3);
    const turn = now / length;
    const wave = (1 - Math.cos(2 * Math.PI * turn)) / 2;

    const parts = Array.from(poster.querySelectorAll('.kicker, .subhead, .body, .detail, .cta, .qr, .fine'));
    const leave = 1 - clamp((now - (length - timing.leave)) / timing.leave);
    parts.forEach((part, index) => {
        const enter = soft(clamp((now - timing.start - index * timing.step) / timing.enter));
        const shown = mode === 'reveal' ? enter * leave : 1;
        part.style.opacity = shown;
        part.style.transform = `translateY(${(1 - shown) * 40}%)`;
    });

    const cta = poster.querySelector('.cta');
    const press = Math.max(0, 1 - Math.abs(turn - 0.65) / 0.04);
    if (cta) cta.style.transform += ` scale(${1 + 0.06 * press})`;

    const background = poster.querySelector('.poster__bg');
    const image = background.querySelector('img');
    if (image) image.style.transform = `scale(${1 + 0.06 * wave})`;
    const tile = parseFloat(getComputedStyle(background).backgroundSize) || 0;
    if (/pattern-(grid|dots)/.test(background.className)) {
        background.style.backgroundPosition = `${-tile * turn}px ${tile * turn}px`;
    }
    if (background.classList.contains('pattern-grain')) {
        const hop = Math.floor(now * 8) % 8;
        background.style.backgroundPosition = `${tile * ((hop * 0.37) % 1)}px ${tile * ((hop * 0.61) % 1)}px`;
    }
}
"""


def video_writer(out):
    command = ["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
               "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "20", "-maxrate", "9M", "-bufsize", "18M",
               "-preset", "medium", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
               "-movflags", "+faststart", str(out)]
    return subprocess.Popen(command, stdin=subprocess.PIPE)


def film(page, out, length, mode):
    box = poster_box(page)
    clip = {"x": 0, "y": 0, "width": box["width"], "height": box["height"]}
    timing = {"start": STARTS_AT, "step": STEP, "enter": ENTER_SECONDS, "leave": LEAVE_SECONDS}
    writer = video_writer(out)
    for number in range(round(length * FPS)):
        page.evaluate(SET_FRAME, [number / FPS, length, mode, timing])
        writer.stdin.write(page.screenshot(type="jpeg", quality=96, clip=clip))
    writer.stdin.close()
    if writer.wait():
        raise SystemExit("ffmpeg could not write the video")


def main():
    parser = argparse.ArgumentParser(description="turn a built poster into a short looping video")
    parser.add_argument("html", type=Path)
    parser.add_argument("--out", type=Path)
    parser.add_argument("--seconds", type=float, default=8)
    parser.add_argument("--mode", choices=["reveal", "pulse"], default="reveal")
    parser.add_argument("--width", type=int, default=1080)
    args = parser.parse_args()
    out = args.out or args.html.parent / "export" / f"motion-{args.mode}.mp4"
    out.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser, page = open_poster(playwright, args.html)
        scale = args.width / poster_box(page)["width"]
        browser.close()
        browser, page = open_poster(playwright, args.html, scale)
        film(page, out, args.seconds, args.mode)
        browser.close()
    print(f"wrote {out}")


if __name__ == "__main__":
    main()
