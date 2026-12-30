import shutil
from pathlib import Path

from bilingual import pair
from case_page import build_case_pages
from notebook_page import build_notebook_home
from drawing_page import build_drawing_home
from drawing_parts import layers_panel

TEMPLATE_ROOT = Path(__file__).resolve().parent.parent / "templates"
TEMPLATES = TEMPLATE_ROOT / "notebook"


def copy_media(data, site):
    source = Path(data.get("media_dir") or ".")
    target = site / "assets" / "work"
    target.mkdir(parents=True, exist_ok=True)
    for project in data.get("projects", []):
        for key in ("media", "media2"):
            for suffix in (".mp4", ".jpg"):
                file = source / f"{project.get(key, '')}{suffix}"
                if project.get(key) and file.exists():
                    shutil.copy(file, target / file.name)


def llms_text(data):
    lines = [f"# {pair(data, 'name')[1]}", "", f"> {pair(data, 'role')[1]}. {pair(data, 'headline')[1]}", ""]
    for project in data.get("projects", []):
        lines.append(f"- [{pair(project, 'title')[1]}]({project['slug']}.html): {pair(project, 'problem')[1]} {pair(project, 'result')[1]}")
    contact = [data.get(key) for key in ("email", "github", "linkedin") if data.get(key)]
    return "\n".join(lines + ["", "Contact: " + " · ".join(contact), ""])


def write_notebook(site, data):
    (site / "index.html").write_text(build_notebook_home(data), encoding="utf-8")
    for name, html in build_case_pages(data).items():
        (site / name).write_text(html, encoding="utf-8")
    for name in ("theme.css", "styles.css", "app.js", "fonts.css"):
        shutil.copy(TEMPLATES / name, site / name)
    shutil.copytree(TEMPLATES / "fonts", site / "fonts", dirs_exist_ok=True)
    copy_media(data, site)
    (site / "llms.txt").write_text(llms_text(data), encoding="utf-8")


SCRIPTS = '<script src="app.js" defer></script>\n  <script src="drawing.js" defer></script>'


def write_drawing(site, data):
    language = data.get("default_lang", "ar")
    home = build_drawing_home(data).replace('<script src="app.js" defer></script>', SCRIPTS)
    (site / "index.html").write_text(home, encoding="utf-8")
    panel = layers_panel(language)
    for name, html in build_case_pages(data).items():
        html = html.replace('<main id="main" class="column case">', '<main id="main" class="case">')
        html = html.replace('<script src="app.js" defer></script>', panel + "\n  " + SCRIPTS)
        (site / name).write_text(html, encoding="utf-8")
    for name in ("theme.css", "styles.css", "app.js", "drawing.js"):
        shutil.copy(TEMPLATE_ROOT / "drawing" / name, site / name)
    shutil.copy(TEMPLATES / "fonts.css", site / "fonts.css")
    shutil.copytree(TEMPLATES / "fonts", site / "fonts", dirs_exist_ok=True)
    copy_media(data, site)
    if data.get("portrait") and Path(data["portrait"]).exists():
        shutil.copy(data["portrait"], site / "assets" / "portrait.webp")
    (site / "llms.txt").write_text(llms_text(data), encoding="utf-8")
