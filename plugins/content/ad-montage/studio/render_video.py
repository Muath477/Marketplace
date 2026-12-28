import argparse
from pathlib import Path

import cv2

from captions import caption_list, srt_text
from compose import draw_frame, load_video
from encode import render


def main():
    parser = argparse.ArgumentParser(description="render timeline.json to video, or one still")
    parser.add_argument("timeline", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--shape", default="9x16", choices=["9x16", "9x16-ad", "4x5", "16x9"])
    parser.add_argument("--start", type=float, default=0)
    parser.add_argument("--end", type=float)
    parser.add_argument("--clean", action="store_true", help="no burned captions, writes an srt beside the video")
    parser.add_argument("--still", type=float, help="write one frame at this second as an image")
    args = parser.parse_args()
    args.out.parent.mkdir(parents=True, exist_ok=True)
    if args.still is not None:
        frame = draw_frame(load_video(args.timeline, args.shape), args.still)
        cv2.imwrite(str(args.out), cv2.cvtColor(frame, cv2.COLOR_RGB2BGR))
        return
    video = render(args.timeline, args.shape, args.out, args.start, args.end, not args.clean)
    if args.clean:
        args.out.with_suffix(".srt").write_text(srt_text(caption_list(video["clock"])), encoding="utf-8")
    print(f"wrote {args.out}")


if __name__ == "__main__":
    main()
