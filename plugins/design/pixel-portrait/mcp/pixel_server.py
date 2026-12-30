import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
sys.path.insert(0, str(Path(__file__).resolve().parent))

from animate import animate_avatar
from backdrop import make_backdrops
from cutout import cut_plain_background
from palette_check import check_palette, make_palette
from thumb_check import thumb_check
from export_pack import export_avatar_pack
from matrix_render import render_pixel_matrix
from palettes import PALETTES
from pixelize import contact_sheet, convert_with_style, make_variants
from presets import STYLE_PRESETS
from quality_check import audit_pixel_image
from spec_file import colors_for
from tool_list import TOOLS

SERVER_INFO = {"name": "pixel-studio", "version": "3.0.0"}


def animate_tool(args):
    blink = None
    if args.get("blink_cells"):
        blink = {"cells": args["blink_cells"], "color": args.get("blink_color", "#2A1A14")}
    colors = colors_for(args["subject_png"])
    return animate_avatar(args["subject_png"], args["output_dir"], colors, args.get("background", "stars"), blink)


def export_tool(args):
    colors = colors_for(args["source_pixel_png"])
    return export_avatar_pack(args["source_pixel_png"], args["output_dir"], colors, args.get("name", ""), args.get("role", ""))


HANDLERS = {
    "list_styles_and_palettes": lambda args: {"styles": STYLE_PRESETS, "palettes": PALETTES},
    "convert_photo_to_pixel": lambda args: convert_with_style(**args),
    "make_variants": lambda args: make_variants(**args),
    "render_pixel_matrix": lambda args: render_pixel_matrix(**args),
    "animate_avatar": animate_tool,
    "export_avatar_pack": export_tool,
    "make_contact_sheet": lambda args: {"sheet": contact_sheet(args["images"], args["labels"], args["output_path"])},
    "audit_pixel_image": lambda args: audit_pixel_image(**args),
    "cut_plain_background": lambda args: cut_plain_background(args["image_path"], args["output_path"], args.get("tolerance", 18)),
    "make_backdrops": lambda args: make_backdrops(args["subject_path"], args["output_dir"], args.get("colors"), args.get("styles")),
    "thumb_check": lambda args: thumb_check(args["image_path"], args.get("output_path"), args.get("pixel_art", False)),
    "make_palette": lambda args: make_palette(args.get("base_hue", 25), args.get("harmony", "spread"), args.get("mode", "light")),
    "check_palette": lambda args: check_palette(args["palette"]),
}


def send(message):
    sys.stdout.write(json.dumps(message, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def call_tool(request_id, params):
    name = params.get("name")
    try:
        result = HANDLERS[name](params.get("arguments", {}))
        text = json.dumps(result, ensure_ascii=False, indent=2)
        send({"jsonrpc": "2.0", "id": request_id, "result": {"content": [{"type": "text", "text": text}]}})
    except Exception as error:
        message = f"Unknown tool: {name}" if name not in HANDLERS else f"Error: {error}"
        send({"jsonrpc": "2.0", "id": request_id, "result": {"isError": True, "content": [{"type": "text", "text": message}]}})


def answer(request):
    request_id, method = request.get("id"), request.get("method", "")
    if method == "initialize":
        result = {"protocolVersion": "2024-11-05", "serverInfo": SERVER_INFO, "capabilities": {"tools": {}}}
        send({"jsonrpc": "2.0", "id": request_id, "result": result})
    elif method == "tools/list":
        send({"jsonrpc": "2.0", "id": request_id, "result": {"tools": TOOLS}})
    elif method == "tools/call":
        call_tool(request_id, request.get("params", {}))
    elif request_id is not None and not method.startswith("notifications/"):
        send({"jsonrpc": "2.0", "id": request_id, "error": {"code": -32601, "message": f"Method not found: {method}"}})


def main():
    for line in sys.stdin:
        try:
            request = json.loads(line)
        except json.JSONDecodeError:
            continue
        answer(request)


if __name__ == "__main__":
    main()
