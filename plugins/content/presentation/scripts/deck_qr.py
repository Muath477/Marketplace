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


def qr_png(url, path, scale=12):
    segno.make(url, error="m", micro=False).save(str(path), kind="png", scale=scale, border=QUIET_ZONE_MODULES)


def decode_image(image_path):
    import cv2

    image = cv2.imread(str(image_path))
    if image is None:
        return ""
    decoded, _, _ = cv2.QRCodeDetector().detectAndDecode(image)
    return decoded
