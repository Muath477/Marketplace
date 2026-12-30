from bilingual import escape, label, pair, say
from flow_diagram import diagram
from notebook_parts import contact_links, footer, page, top_bar, ui
from sidebar_page import avatar


def proof_list(data, language):
    arabic, english = pair(data, "proof")
    if not arabic:
        return ""
    items = "".join(say("li", {"p_ar": a.strip(), "p_en": e.strip()}, "p", language)
                    for a, e in zip(arabic.split(";"), english.split(";")))
    return f'<ul class="proof">{items}</ul>'


def intro(data, language):
    return f"""<section class="intro">
  {avatar(data)}
  {say("h1", data, "name", language)}
  {say("p", data, "role", language, ' class="role"')}
  {say("p", data, "headline", language, ' class="headline"')}
  {proof_list(data, language)}
  {contact_links(data, language)}
</section>"""


def preview(project):
    if project.get("media"):
        base = f"assets/work/{escape(project['media'])}"
        return f'<div class="frame"><video src="{base}.mp4" poster="{base}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video></div>'
    return diagram(project)


def short_item(project, language):
    return f"""<li class="short">
  <a href="{escape(project['slug'])}.html">{say("h3", project, "title", language)}{say("span", project, "metric", language, ' class="metric"')}</a>
  {say("p", project, "problem", language)}
</li>"""


def work_item(project, language):
    if not project.get("media"):
        return short_item(project, language)
    return f"""<li class="work">
  <a class="work-link" href="{escape(project['slug'])}.html">
    {preview(project)}
    <div class="work-text">
      <p class="meta">{say("span", project, "metric", language, ' class="metric"')}</p>
      {say("h3", project, "title", language)}
      {say("p", project, "problem", language)}
      {ui("span", "read", language, ' class="more"')}
    </div>
  </a>
  {outside_link(project)}
</li>"""


def outside_link(project):
    address = project.get("link") or project.get("repo")
    if not address:
        return ""
    shown = address.replace("https://", "").replace("github.com/", "").rstrip("/")
    return f'<a class="outside mono" href="{escape(address)}" target="_blank" rel="noopener noreferrer">{escape(shown)} ↗</a>'


def experience_row(item, language):
    period = say("span", item, "period", language, ' class="when"')
    return f'<li class="line">{period}<div>{say("h3", item, "title", language)}{say("p", item, "summary", language)}</div></li>'


GROUP_CLASS = ' class="group"'


def tools_line(data, language):
    groups = "".join(f'<li>{say("span", group, "group", language, GROUP_CLASS)}<span>{escape(", ".join(group["items"]))}</span></li>'
                     for group in data.get("skills", []))
    return f'<section id="tools">{ui("h2", "tools", language)}<ul class="tools">{groups}</ul></section>' if groups else ""


def home_body(data, language):
    projects = data.get("projects", [])
    featured = "".join(work_item(project, language) for project in projects if project.get("media"))
    others = "".join(work_item(project, language) for project in projects if not project.get("media"))
    works = f'<ol class="works">{featured}</ol><ul class="shorts">{others}</ul>'
    lines = "".join(experience_row(item, language) for item in data.get("experience", []))
    about = say("p", data, "about", language)
    now = say("p", data, "now", language, ' class="now"')
    return f"""{top_bar(data, language, "#top")}
<main id="main" class="column">
  {intro(data, language)}
  <section id="work">{ui("h2", "work", language)}{works}</section>
  <section id="about">{label("h2", "about", language)}{about}{now}</section>
  <section id="experience">{label("h2", "experience", language)}<ol class="lines">{lines}</ol></section>
  {tools_line(data, language)}
</main>
{footer(data, language)}"""


def build_notebook_home(data):
    language = data.get("default_lang", "ar")
    return page(data, language, "", home_body(data, language))
