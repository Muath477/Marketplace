from bilingual import escape, label, pair, say, text_attributes
from drawing_parts import avatar_figure, layers_panel, title_block, xray
from notebook_page import experience_row, outside_link, short_item, tools_line
from notebook_parts import contact_links, footer, page, ui

SHEETS = (
    ("top", "البداية", "Start"),
    ("work", "المشاريع", "Work"),
    ("about", "عني", "About"),
    ("experience", "الخبرة", "Experience"),
)


def sheet_nav(data, language):
    name = pair(data, "name")
    attributes, shown = text_attributes(name[0], name[1], language)
    links = "".join(f'<a href="#{key}" data-section="{key}"><span class="sheet-no">A-{index + 1:02d}</span>'
                    f'<span data-ar="{ar}" data-en="{en}">{ar if language == "ar" else en}</span></a>'
                    for index, (key, ar, en) in enumerate(SHEETS))
    toggles = ('<button id="lang-toggle" class="text-button" type="button">EN</button>'
               + ui("button", "theme", language, ' id="theme-toggle" class="text-button" type="button"'))
    return (f'<header class="top"><a class="home" href="#top" {attributes}>{shown}</a>'
            f'<nav class="sheets" aria-label="Sheets">{links}</nav><div class="toggles">{toggles}</div></header>')


def hero(data, language):
    return f"""<section id="top" class="sheet hero" data-sheet="A-01">
  <div class="coords mono" aria-hidden="true">x 000 · y 000</div>
  {avatar_figure(data, language)}
  {title_block(data, language, contact_links(data, language))}
</section>"""


def featured(project, language, first):
    media = xray(project, language) if first else (
        f'<div class="frame"><video src="assets/work/{escape(project["media"])}.mp4" '
        f'poster="assets/work/{escape(project["media"])}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video></div>')
    return f"""<article class="feature">
  {media}
  <div class="feature-text">
    {say("p", project, "metric", language, ' class="metric"')}
    {say("h3", project, "title", language)}
    {say("p", project, "problem", language)}
    <p class="feature-links"><a class="more" href="{escape(project['slug'])}.html">{ui("span", "read", language)}</a>{outside_link(project)}</p>
  </div>
</article>"""


def work_sheet(data, language):
    projects = data.get("projects", [])
    shown = [project for project in projects if project.get("media")]
    features = "".join(featured(project, language, index == 0) for index, project in enumerate(shown))
    others = "".join(short_item(project, language) for project in projects if not project.get("media"))
    return f'<section id="work" class="sheet" data-sheet="A-02">{ui("h2", "work", language)}{features}<ul class="shorts">{others}</ul></section>'


def drawing_body(data, language):
    lines = "".join(experience_row(item, language) for item in data.get("experience", []))
    about = say("p", data, "about", language) + say("p", data, "now", language, ' class="now"')
    return f"""{sheet_nav(data, language)}
<main id="main" class="drawing">
  {hero(data, language)}
  {work_sheet(data, language)}
  <section id="about" class="sheet" data-sheet="A-03">{label("h2", "about", language)}{about}</section>
  <section id="experience" class="sheet" data-sheet="A-04">{label("h2", "experience", language)}<ol class="lines">{lines}</ol>{tools_line(data, language)}</section>
</main>
{footer(data, language)}
{layers_panel(language)}"""


def build_drawing_home(data):
    language = data.get("default_lang", "ar")
    return page(data, language, "", drawing_body(data, language))
