import json
import shutil
from pathlib import Path

from bilingual import pair

PACK_FILES = {
    "avatar": "pack/avatar_512.png",
    "og_image": "pack/og_image_1200x630.png",
    "favicon": "pack/favicon.ico",
    "apple_touch": "pack/apple_touch_180.png",
}


def copy_pixel_pack(pack_dir, site_dir):
    if not pack_dir or not Path(pack_dir).exists():
        return {}
    assets = site_dir / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    found = {}
    for key, relative in PACK_FILES.items():
        source = Path(pack_dir) / relative
        if source.exists():
            shutil.copy(source, assets / source.name)
            found[key] = f"assets/{source.name}"
    sprite = Path(pack_dir) / "animation" / "idle_sprite.png"
    if sprite.exists():
        shutil.copy(sprite, assets / sprite.name)
        info = json.loads((sprite.parent / "idle_sprite.json").read_text())
        found["sprite"] = {"path": f"assets/{sprite.name}", "frames": info["frames"], "frame_ms": info["frame_ms"]}
    return found


def robots_and_sitemap(site_dir, site_url):
    sitemap_line = f"Sitemap: {site_url.rstrip('/')}/sitemap.xml\n" if site_url else ""
    (site_dir / "robots.txt").write_text("User-agent: *\nAllow: /\n" + sitemap_line, encoding="utf-8")
    if site_url:
        page = f'<url><loc>{site_url.rstrip("/")}/</loc></url>'
        sitemap = f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{page}</urlset>\n'
        (site_dir / "sitemap.xml").write_text(sitemap, encoding="utf-8")


def not_found_page(site_dir):
    page = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>404</title><link rel="stylesheet" href="theme.css"><link rel="stylesheet" href="styles.css"></head>
<body><main id="main"><section class="contact"><h1>404</h1><p>الصفحة مو موجودة. Page not found.</p>
<a class="button primary" href="./">الرئيسية · Home</a></section></main></body>
</html>
"""
    (site_dir / "404.html").write_text(page, encoding="utf-8")


def github_readme(data):
    lines = [f"# {pair(data, 'name')[1]}", "", f"**{pair(data, 'role')[1]}**", "", pair(data, "headline")[1], ""]
    if data.get("site_url"):
        lines += [f"[Portfolio]({data['site_url']})", ""]
    lines += ["## Selected work", ""]
    for project in data.get("projects", []):
        title, metric = pair(project, "title")[1], pair(project, "metric")[1]
        link = project.get("link") or project.get("repo")
        name = f"[{title}]({link})" if link else title
        lines.append(f"- **{name}**: {pair(project, 'problem')[1]}" + (f" ({metric})" if metric else ""))
    tools = [item for group in data.get("skills", []) for item in group.get("items", [])]
    if tools:
        lines += ["", "## Tools", "", " · ".join(tools)]
    return "\n".join(lines) + "\n"
