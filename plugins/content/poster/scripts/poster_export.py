import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from pypdf import PdfReader
from PIL import Image

from poster_page import poster_box, with_page
from poster_sizes import MM_PER_INCH

CSS_DPI = 96


def mm_to_css_px(millimeters):
    return millimeters * CSS_DPI / MM_PER_INCH


def screenshot_poster(html_path, out_path, scale, trimmed, dpi=None):
    def work(page):
        box = poster_box(page)
        bleed_px = mm_to_css_px(box["bleedMm"]) if trimmed else 0
        clip = {
            "x": bleed_px,
            "y": bleed_px,
            "width": box["width"] - 2 * bleed_px,
            "height": box["height"] - 2 * bleed_px,
        }
        page.screenshot(path=str(out_path), clip=clip, full_page=True)

    with_page(html_path, work, scale)
    if dpi:
        image = Image.open(out_path)
        image.save(out_path, dpi=(dpi, dpi))


def export_pdf(html_path, out_path, trimmed):
    def work(page):
        box = poster_box(page)
        bleed_mm = box["bleedMm"] if trimmed else 0
        width_mm = box["trimWidthMm"] + (0 if trimmed else 2 * box["bleedMm"])
        height_mm = box["trimHeightMm"] + (0 if trimmed else 2 * box["bleedMm"])
        page.add_style_tag(
            content=f"@page{{size:{width_mm}mm {height_mm}mm;margin:0}}"
            f".poster{{position:absolute;left:-{bleed_mm}mm;top:-{bleed_mm}mm}}"
            f"html,body{{width:{width_mm}mm;height:{height_mm}mm;overflow:hidden}}"
        )
        page.pdf(path=str(out_path), width=f"{width_mm}mm", height=f"{height_mm}mm", print_background=True, prefer_css_page_size=True)

    with_page(html_path, work)


def preview_command(arguments):
    html_path = Path(arguments.html)
    out_path = Path(arguments.out) if arguments.out else html_path.parent / "export" / "preview.png"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    box = with_page(html_path, poster_box)
    scale = arguments.width / box["width"]
    screenshot_poster(html_path, out_path, scale, trimmed=False)
    print(f"wrote {out_path}")


def png_command(arguments):
    html_path = Path(arguments.html)
    out_path = html_path.parent / "export" / f"poster-{arguments.dpi}dpi.png"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    screenshot_poster(html_path, out_path, arguments.dpi / CSS_DPI, trimmed=True, dpi=arguments.dpi)
    size = Image.open(out_path).size
    print(f"wrote {out_path} ({size[0]} x {size[1]} px)")


def pdf_command(arguments):
    html_path = Path(arguments.html)
    export_dir = html_path.parent / "export"
    export_dir.mkdir(parents=True, exist_ok=True)
    print_path = export_dir / "poster-print-with-bleed.pdf"
    trim_path = export_dir / "poster-trimmed.pdf"
    export_pdf(html_path, print_path, trimmed=False)
    export_pdf(html_path, trim_path, trimmed=True)
    print(f"wrote {print_path}")
    print(f"wrote {trim_path}")


def pdf_size_mm(pdf_path):
    reader = PdfReader(str(pdf_path))
    box = reader.pages[0].mediabox
    points_to_mm = MM_PER_INCH / 72
    return len(reader.pages), float(box.width) * points_to_mm, float(box.height) * points_to_mm


def verify_command(arguments):
    html_path = Path(arguments.html)
    box = with_page(html_path, poster_box)
    expectations = {
        "poster-print-with-bleed.pdf": (box["trimWidthMm"] + 2 * box["bleedMm"], box["trimHeightMm"] + 2 * box["bleedMm"]),
        "poster-trimmed.pdf": (box["trimWidthMm"], box["trimHeightMm"]),
    }
    failed = False
    for name, (width, height) in expectations.items():
        path = html_path.parent / "export" / name
        if not path.exists():
            print(f"missing {path}")
            failed = True
            continue
        pages, found_width, found_height = pdf_size_mm(path)
        wrong = pages != 1 or abs(found_width - width) > 0.6 or abs(found_height - height) > 0.6
        failed = failed or wrong
        print(f"{'FAIL' if wrong else 'ok  '} {name}: {pages} page, {found_width:.1f} x {found_height:.1f} mm (expected {width:.1f} x {height:.1f})")
    sys.exit(1 if failed else 0)


def main():
    parser = argparse.ArgumentParser(description="export a built poster")
    commands = parser.add_subparsers(dest="command", required=True)

    preview = commands.add_parser("preview")
    preview.add_argument("html")
    preview.add_argument("--width", type=int, default=1000)
    preview.add_argument("--out", default="")
    preview.set_defaults(run=preview_command)

    png = commands.add_parser("png")
    png.add_argument("html")
    png.add_argument("--dpi", type=int, default=150)
    png.set_defaults(run=png_command)

    pdf = commands.add_parser("pdf")
    pdf.add_argument("html")
    pdf.set_defaults(run=pdf_command)

    verify = commands.add_parser("verify")
    verify.add_argument("html")
    verify.set_defaults(run=verify_command)

    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
