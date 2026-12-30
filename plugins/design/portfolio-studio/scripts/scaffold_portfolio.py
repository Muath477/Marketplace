import argparse
import json
import shutil
from pathlib import Path

from markdown_profile import parse_profile_markdown
from page_shell import build_page
from sidebar_page import build_sidebar_page
from notebook_files import write_drawing, write_notebook
from site_files import copy_pixel_pack, github_readme, not_found_page, robots_and_sitemap
from themes import THEMES, theme_css, theme_settings

TEMPLATES = Path(__file__).resolve().parent.parent / "templates"


def load_data(source):
    if str(source).endswith(".md"):
        return parse_profile_markdown(source)
    return json.loads(Path(source).read_text(encoding="utf-8"))


def write_layout(site, data, chosen):
    if data.get("layout") == "drawing":
        write_drawing(site, data)
        return
    if data.get("layout") == "notebook":
        write_notebook(site, data)
        return
    if data.get("layout") == "sidebar":
        (site / "index.html").write_text(build_sidebar_page(data, {}), encoding="utf-8")
        for name in ("theme.css", "styles.css", "app.js"):
            shutil.copy(TEMPLATES / "sidebar" / name, site / name)
        return
    (site / "index.html").write_text(build_page(data, theme_settings(chosen)), encoding="utf-8")
    (site / "theme.css").write_text(theme_css(chosen), encoding="utf-8")
    for name in ("styles.css", "app.js"):
        shutil.copy(TEMPLATES / name, site / name)


def scaffold_portfolio(data, output_dir, theme=None, pixel_pack_dir=None):
    site = Path(output_dir)
    site.mkdir(parents=True, exist_ok=True)
    chosen = theme or data.get("theme") or "pixel-arcade"
    data = {**data, **copy_pixel_pack(pixel_pack_dir or data.get("pixel_pack_dir"), site)}
    write_layout(site, data, chosen)
    robots_and_sitemap(site, data.get("site_url", ""))
    not_found_page(site)
    (site / "GITHUB_PROFILE_README.md").write_text(github_readme(data), encoding="utf-8")
    files = sorted(str(path.relative_to(site)) for path in site.rglob("*") if path.is_file())
    return {"status": "ok", "layout": data.get("layout", "classic"), "theme": chosen if not data.get("layout") else None, "site": str(site.resolve()), "files": files,
            "pixel_avatar": "sprite" in data or "avatar" in data}


def main():
    parser = argparse.ArgumentParser(description="Build a bilingual portfolio from profile.md or portfolio_data.json")
    parser.add_argument("source")
    parser.add_argument("output_dir")
    parser.add_argument("--theme", choices=list(THEMES))
    parser.add_argument("--pixel-pack")
    args = parser.parse_args()
    source = Path(args.source)
    data = load_data(source)
    pack = args.pixel_pack or data.get("pixel_pack_dir")
    if pack and not Path(pack).is_absolute():
        pack = str((source.parent / pack).resolve())
    result = scaffold_portfolio(data, args.output_dir, args.theme, pack)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
