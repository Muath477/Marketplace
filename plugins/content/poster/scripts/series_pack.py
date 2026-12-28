import argparse
import html
import json
import shutil
import sys
import zipfile
from pathlib import Path

from PIL import Image

PAGE = """<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>
*{{box-sizing:border-box;margin:0}}body{{background:#0f1115;color:#eee;font-family:system-ui,sans-serif;padding:28px}}
h1{{font-size:26px;margin-bottom:6px}}p{{color:#9aa0a8;margin-bottom:22px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}}
.card{{display:block;text-decoration:none;color:#ddd;background:#181b21;border-radius:10px;overflow:hidden}}
.card img{{width:100%;display:block;aspect-ratio:4/5;object-fit:cover}}.card span{{display:block;padding:10px 12px;font-size:14px}}
.box{{display:none;position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:9;align-items:center;justify-content:center}}
.box:target{{display:flex}}.box img{{max-height:94vh;max-width:94vw;border-radius:6px}}
.close{{position:absolute;top:14px;left:22px;font-size:40px;color:#fff;text-decoration:none}}
.nav{{position:absolute;top:50%;font-size:60px;color:#fff;text-decoration:none;padding:10px 20px}}.prev{{right:6px}}.next{{left:6px}}
</style></head><body><h1>{title}</h1><p>اضغط على أي بوستر لتكبيره</p><div class="grid">{cards}</div>{boxes}</body></html>"""


def png_files(folder):
    files = sorted(Path(folder).glob("*.png"))
    if not files:
        sys.exit(f"no png files in {folder}")
    return files


def read_names(path):
    if path:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    return {}


def plain_name(file):
    return file.stem.lstrip("0123456789").lstrip("-_ ") or file.stem


def sheet_command(args):
    files = png_files(args.folder)
    width, height = args.cell
    columns = 2 if args.per <= 4 else 5
    rows = -(-args.per // columns)
    for start in range(0, len(files), args.per):
        group = files[start:start + args.per]
        sheet = Image.new("RGB", (width * columns, height * rows), "white")
        for index, file in enumerate(group):
            cell = Image.open(file).convert("RGB").resize((width, height), Image.LANCZOS)
            sheet.paste(cell, ((index % columns) * width, (index // columns) * height))
        out = Path(args.out).with_name(f"{Path(args.out).stem}{start // args.per + 1}.png")
        sheet.save(out)
        print(f"wrote {out}")


def pack_command(args):
    files = png_files(args.folder)
    names = read_names(args.names)
    out = Path(args.out)
    (out / "posters").mkdir(parents=True, exist_ok=True)
    cards, boxes = [], []
    archive = zipfile.ZipFile(out / f"posters-{len(files)}.zip", "w", zipfile.ZIP_DEFLATED)
    for index, file in enumerate(files):
        number = f"{index + 1:02d}"
        label = names.get(number, plain_name(file))
        shutil.copy(file, out / "posters" / f"{number}.png")
        archive.write(file, f"{number}-{label}.png")
        previous = f"{(index - 1) % len(files) + 1:02d}"
        following = f"{(index + 1) % len(files) + 1:02d}"
        cards.append(f'<a class="card" href="#p{number}"><img src="posters/{number}.png" loading="lazy" alt="{html.escape(label)}"><span>{number} · {html.escape(label)}</span></a>')
        boxes.append(f'<div class="box" id="p{number}"><a class="close" href="#">×</a><a class="nav prev" href="#p{previous}">›</a><a class="nav next" href="#p{following}">‹</a><img src="posters/{number}.png" alt=""></div>')
    archive.close()
    (out / "index.html").write_text(PAGE.format(title=html.escape(args.title), cards="".join(cards), boxes="".join(boxes)), encoding="utf-8")
    print(f"wrote {out / 'index.html'} and {out / f'posters-{len(files)}.zip'}")


def main():
    parser = argparse.ArgumentParser(description="contact sheets and a gallery for a poster series")
    commands = parser.add_subparsers(dest="command", required=True)
    sheet = commands.add_parser("sheet")
    sheet.add_argument("folder")
    sheet.add_argument("out")
    sheet.add_argument("--per", type=int, default=10)
    sheet.add_argument("--cell", type=int, nargs=2, default=[360, 450])
    pack = commands.add_parser("pack")
    pack.add_argument("folder")
    pack.add_argument("out")
    pack.add_argument("--title", required=True)
    pack.add_argument("--names")
    args = parser.parse_args()
    {"sheet": sheet_command, "pack": pack_command}[args.command](args)


if __name__ == "__main__":
    main()
