import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import argparse
import io
import re

import segno

QUIET_ZONE_MODULES = 4


def qr_svg(url, dark="#000000", light="#FFFFFF"):
    code = segno.make(url, error="m", micro=False)
    buffer = io.BytesIO()
    code.save(buffer, kind="svg", scale=1, border=QUIET_ZONE_MODULES, dark=dark, light=light, xmldecl=False, svgns=True, nl=False)
    svg = buffer.getvalue().decode("utf-8")
    return re.sub(r'width="(\d+)" height="(\d+)"', r'viewBox="0 0 \1 \2"', svg, count=1)


def decode_image(image_path):
    import cv2

    image = cv2.imread(str(image_path))
    if image is None:
        return ""
    decoded, _, _ = cv2.QRCodeDetector().detectAndDecode(image)
    return decoded


def make_command(arguments):
    svg = qr_svg(arguments.url, arguments.dark, arguments.light)
    Path(arguments.out).write_text(svg, encoding="utf-8")
    print(f"wrote {arguments.out}")


def decode_command(arguments):
    decoded = decode_image(arguments.image)
    if not decoded:
        print("no QR code could be read")
        sys.exit(1)
    print(decoded)
    if arguments.expect and decoded != arguments.expect:
        print(f"expected {arguments.expect}")
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="make or decode a poster QR code")
    commands = parser.add_subparsers(dest="command", required=True)

    make = commands.add_parser("make")
    make.add_argument("url")
    make.add_argument("--out", required=True)
    make.add_argument("--dark", default="#000000")
    make.add_argument("--light", default="#FFFFFF")
    make.set_defaults(run=make_command)

    decode = commands.add_parser("decode")
    decode.add_argument("image")
    decode.add_argument("--expect", default="")
    decode.set_defaults(run=decode_command)

    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
