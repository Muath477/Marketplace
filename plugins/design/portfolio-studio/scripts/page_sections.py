from bilingual import escape, label, pair, say


def pixel_avatar(data):
    sprite = data.get("sprite")
    name = escape(pair(data, "name")[1])
    if sprite:
        style = f"--frames:{sprite['frames']};--frame-ms:{sprite['frame_ms']}ms;background-image:url('{sprite['path']}')"
        return f'<div class="pixel-avatar" role="img" aria-label="{name}" style="{style}"></div>'
    if data.get("avatar"):
        return f'<img class="pixel-still" src="{escape(data["avatar"])}" alt="{name}" width="256" height="256">'
    return ""


def hero_links(data, language):
    links = []
    if data.get("email"):
        links.append(label("a", "email", language, f' class="button primary" href="mailto:{escape(data["email"])}"'))
    if data.get("resume"):
        links.append(label("a", "resume", language, f' class="button" href="{escape(data["resume"])}"'))
    for name, shown in (("github", "GitHub"), ("linkedin", "LinkedIn"), ("x", "X")):
        if data.get(name):
            links.append(f'<a class="button" href="{escape(data[name])}" rel="noopener noreferrer" target="_blank">{shown}</a>')
    return "".join(links)


def hero(data, language):
    return f"""<section class="hero reveal" id="top">
  <div class="hero-text">
    {say("p", data, "name", language, ' class="eyebrow"')}
    {say("h1", data, "headline", language)}
    {say("p", data, "role", language, ' class="role"')}
    <div class="links">{hero_links(data, language)}</div>
  </div>
  <div class="hero-art">{pixel_avatar(data)}</div>
</section>"""


def case_part(project, key, language):
    if not pair(project, key)[0]:
        return ""
    return f'<div class="case-part">{label("h4", key, language)}{say("p", project, key, language)}</div>'


def project_links(project, language):
    links = ""
    if project.get("link"):
        links += label("a", "view", language, f' href="{escape(project["link"])}" rel="noopener noreferrer" target="_blank"')
    if project.get("repo"):
        links += label("a", "code", language, f' href="{escape(project["repo"])}" rel="noopener noreferrer" target="_blank"')
    return links


def project_card(project, language):
    tags = "".join(f'<li>{escape(item)}</li>' for item in project.get("stack", []))
    parts = "".join(case_part(project, key, language) for key in ("problem", "build", "result"))
    return f"""<article class="card project reveal">
  {say("h3", project, "title", language)}
  {say("p", project, "metric", language, ' class="metric"')}
  {say("p", project, "problem", language, ' class="summary"')}
  <ul class="tags" aria-label="Stack">{tags}</ul>
  <details>{label("summary", "case", language)}{parts}</details>
  <div class="card-links">{project_links(project, language)}</div>
</article>"""


def projects(data, language):
    cards = "".join(project_card(project, language) for project in data.get("projects", []))
    return f'<section id="projects">{label("h2", "projects", language)}<div class="bento">{cards}</div></section>' if cards else ""


def experience(data, language):
    rows = []
    for item in data.get("experience", []):
        period = f'<span class="period">{escape(item.get("period", ""))}</span>'
        rows.append(f'<li class="reveal">{period}{say("h3", item, "title", language)}{say("p", item, "summary", language)}</li>')
    return f'<section id="experience">{label("h2", "experience", language)}<ol class="timeline">{"".join(rows)}</ol></section>' if rows else ""


def skills(data, language):
    groups = []
    for group in data.get("skills", []):
        items = "".join(f"<li>{escape(item)}</li>" for item in group.get("items", []))
        groups.append(f'<div class="skill-group reveal">{say("h3", group, "group", language)}<ul class="tags">{items}</ul></div>')
    return f'<section id="skills">{label("h2", "skills", language)}<div class="skills">{"".join(groups)}</div></section>' if groups else ""


def text_section(data, key, language):
    body = say("p", data, key, language)
    return f'<section id="{key}" class="reveal">{label("h2", key, language)}{body}</section>' if body else ""


def contact(data, language):
    if not data.get("email"):
        return ""
    email = escape(data["email"])
    copy_button = label("button", "copy", language, f' class="button" type="button" data-copy="{email}"')
    mail = f'<a class="big-mail" href="mailto:{email}">{email}</a>'
    return f'<section id="contact" class="contact reveal">{label("h2", "contact", language)}{mail}{copy_button}</section>'
