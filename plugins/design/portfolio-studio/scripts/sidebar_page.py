from bilingual import escape, label, pair, say
from page_shell import head

NAV_SECTIONS = ("about", "projects", "experience")


def avatar(data):
    sprite = data.get("sprite")
    name = escape(pair(data, "name")[1])
    if sprite:
        style = f"--frames:{sprite['frames']};--frame-ms:{sprite['frame_ms']}ms;background-image:url('{sprite['path']}')"
        return f'<div class="avatar" role="img" aria-label="{name}" style="{style}"></div>'
    if data.get("avatar"):
        return f'<img class="avatar still" src="{escape(data["avatar"])}" alt="{name}" width="96" height="96">'
    return ""


def nav(language):
    items = "".join(
        f'<li><a href="#{key}" data-section="{key}"><span class="line"></span>{label("span", key, language)}</a></li>'
        for key in NAV_SECTIONS
    )
    return f'<nav class="jump" aria-label="Sections"><ul>{items}</ul></nav>'


def social_links(data, language):
    links = []
    for key, shown in (("github", "GitHub"), ("linkedin", "LinkedIn")):
        if data.get(key):
            links.append(f'<a href="{escape(data[key])}" target="_blank" rel="noopener noreferrer">{shown} ↗</a>')
    if data.get("email"):
        email = escape(data["email"])
        links.append(f'<a href="mailto:{email}">{email}</a>')
        links.append(label("button", "copy", language, f' class="copy" type="button" data-copy="{email}"'))
    if data.get("resume"):
        links.append(label("a", "resume", language, f' class="resume" href="{escape(data["resume"])}"'))
    return f'<div class="social">{"".join(links)}</div>'


def sidebar(data, language):
    return f"""<header class="side">
  <div class="side-top">
    {avatar(data)}
    {say("h1", data, "name", language)}
    {say("p", data, "title", language, ' class="title"')}
    {say("p", data, "headline", language, ' class="pitch"')}
    {nav(language)}
  </div>
  {social_links(data, language)}
</header>"""


def experience_row(item, language):
    period = f'<span class="when">{escape(item.get("period", ""))}</span>'
    return f'<li class="row">{period}<div>{say("h3", item, "title", language)}{say("p", item, "summary", language)}</div></li>'


def project_links(project, language):
    links = ""
    for key, name in (("link", "view"), ("repo", "code")):
        if project.get(key):
            links += label("a", name, language, f' href="{escape(project[key])}" target="_blank" rel="noopener noreferrer"')
    return f'<div class="links">{links}</div>' if links else ""


def project_row(project, language):
    tags = "".join(f"<li>{escape(item)}</li>" for item in project.get("stack", []))
    details = "".join(
        f'<div class="part">{label("h4", key, language)}{say("p", project, key, language)}</div>'
        for key in ("build", "result") if pair(project, key)[0]
    )
    return f"""<li class="row project">
  <div>
    {say("h3", project, "title", language)}
    {say("p", project, "metric", language, ' class="metric"')}
    {say("p", project, "problem", language)}
    <details>{label("summary", "case", language)}{details}</details>
    <ul class="tags">{tags}</ul>
    {project_links(project, language)}
  </div>
</li>"""


def section(key, inner, language):
    heading = label("h2", key, language, ' class="sticky-title"')
    return f'<section id="{key}">{heading}{inner}</section>'


def content(data, language):
    about = say("p", data, "about", language) + say("p", data, "now", language, ' class="now"')
    rows = "".join(experience_row(item, language) for item in data.get("experience", []))
    cards = "".join(project_row(project, language) for project in data.get("projects", []))
    return (section("about", about, language) + section("projects", f'<ol class="rows">{cards}</ol>', language)
            + section("experience", f'<ol class="rows">{rows}</ol>', language))


def build_sidebar_page(data, settings):
    language = data.get("default_lang", "ar")
    direction = "rtl" if language == "ar" else "ltr"
    return f"""<!DOCTYPE html>
<html lang="{language}" dir="{direction}" data-theme="dark">
<head>{head(data, language)}</head>
<body>
  {label("a", "skip", language, ' class="skip" href="#main"')}
  <div class="spotlight" aria-hidden="true"></div>
  <button id="lang-toggle" class="lang" type="button">EN</button>
  <div class="layout">
    {sidebar(data, language)}
    <main id="main">{content(data, language)}</main>
  </div>
  <script src="app.js" defer></script>
</body>
</html>
"""
