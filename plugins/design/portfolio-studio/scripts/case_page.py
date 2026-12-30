from bilingual import escape, pair, say
from flow_diagram import diagram
from drawing_parts import gate_controls
from notebook_parts import footer, page, top_bar, ui, video


def decisions(project, language):
    items = ""
    for number in range(1, 6):
        key = f"decision_{number}"
        if not pair(project, key)[0]:
            continue
        cost = say("p", project, f"cost_{number}", language)
        tag = ui("span", "cost", language, ' class="tag"')
        cost_block = f'<div class="cost">{tag}{cost}</div>' if cost else ""
        items += f'<li><span class="mono step">{number:02d}</span><div>{say("p", project, key, language)}{cost_block}</div></li>'
    return f'<section>{ui("h2", "decisions", language)}<ol class="decisions">{items}</ol></section>' if items else ""


def project_links(project, language):
    links = ""
    for key, name in (("link", "live"), ("repo", "code")):
        if project.get(key):
            links += ui("a", name, language, f' href="{escape(project[key])}" target="_blank" rel="noopener noreferrer"')
    return f'<p class="links">{links}</p>' if links else ""


def stat_tiles(project, language):
    arabic, english = pair(project, "stats")
    if not arabic:
        return ""
    pairs = zip(arabic.split(";"), english.split(";"))
    tiles = "".join(say("li", {"t_ar": a.strip(), "t_en": e.strip()}, "t", language) for a, e in pairs)
    return f'<ul class="stats mono">{tiles}</ul>'


def role_line(project, language):
    if not pair(project, "role")[0]:
        return ""
    tag = ui("span", "role", language, ' class="tag"')
    return f'<p class="role-line">{tag}{say("span", project, "role", language)}</p>'


def case_head(project, language):
    tags = "".join(f"<li>{escape(item)}</li>" for item in project.get("stack", []))
    return f"""<header class="case-head">
  <p class="meta"><span class="mono">{escape(project.get("year", ""))}</span></p>
  {say("h1", project, "title", language)}
  {say("p", project, "problem", language, ' class="headline"')}
  {role_line(project, language)}
  {stat_tiles(project, language)}
  {project_links(project, language)}
  <ul class="tags">{tags}</ul>
</header>"""


def next_link(projects, index, language):
    following = projects[(index + 1) % len(projects)]
    hint = ui("span", "next", language, ' class="mono"')
    title = say("span", following, "title", language, ' class="next-title"')
    return f'<a class="next" href="{escape(following["slug"])}.html">{hint}{title}</a>'


def closing_sections(project, language):
    result = f'<section>{ui("h2", "result", language)}{say("p", project, "result", language)}</section>'
    limits = say("p", project, "limits", language)
    return result + (f'<section class="limits">{ui("h2", "limits", language)}{limits}</section>' if limits else "")


def case_body(data, projects, index, language):
    project = projects[index]
    name = pair(project, "title")[1]
    figure = diagram(project)
    how = f'<section>{ui("h2", "how", language)}{figure}{gate_controls(project, language)}</section>' if figure else ""
    back = ui("a", "back", language, ' class="back" href="index.html#work"')
    return f"""{top_bar(data, language, "index.html")}
<main id="main" class="column case">
  {back}
  {case_head(project, language)}
  {video(name, project, "media", language)}
  {how}
  {decisions(project, language)}
  {video(name, project, "media2", language)}
  {closing_sections(project, language)}
  {next_link(projects, index, language)}
</main>
{footer(data, language)}"""


def build_case_pages(data):
    language = data.get("default_lang", "ar")
    projects = data.get("projects", [])
    pages = {}
    for index, project in enumerate(projects):
        title = pair(project, "title")[0 if language == "ar" else 1]
        pages[f"{project['slug']}.html"] = page(data, language, title, case_body(data, projects, index, language))
    return pages
