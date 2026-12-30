import json

from bilingual import escape, label, pair
from page_sections import contact, experience, hero, projects, skills, text_section

FONTS = ("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700"
         "&family=JetBrains+Mono:wght@400;600&family=Pixelify+Sans:wght@500;700&display=swap")


def absolute(site_url, path):
    return f"{site_url.rstrip('/')}/{path}" if site_url else path


def person_schema(data):
    same_as = [data[name] for name in ("github", "linkedin", "x") if data.get(name)]
    person = {"@context": "https://schema.org", "@type": "Person", "name": pair(data, "name")[1],
              "jobTitle": pair(data, "role")[1], "url": data.get("site_url", ""), "sameAs": same_as}
    return json.dumps(person, ensure_ascii=False)


def icon_links(data):
    links = ""
    if data.get("favicon"):
        links += f'<link rel="icon" href="{escape(data["favicon"])}" sizes="any">\n  '
    if data.get("apple_touch"):
        links += f'<link rel="apple-touch-icon" href="{escape(data["apple_touch"])}">\n  '
    return links


def pick(data, key, language):
    return pair(data, key)[0 if language == "ar" else 1]


def social_tags(data, title, description):
    site_url = data.get("site_url", "")
    tags = [f'<meta property="og:type" content="profile">', f'<meta property="og:title" content="{title}">',
            f'<meta property="og:description" content="{description}">', f'<meta property="og:url" content="{escape(site_url)}">',
            '<meta name="twitter:card" content="summary_large_image">']
    if data.get("og_image"):
        image = escape(absolute(site_url, data["og_image"]))
        tags += [f'<meta property="og:image" content="{image}">', f'<meta name="twitter:image" content="{image}">']
    return "\n  ".join(tags)


def head(data, language):
    title = f"{escape(pick(data, 'name', language))} | {escape(pick(data, 'role', language))}"
    description = escape(pick(data, "headline", language))
    return f"""<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{escape(data.get('site_url') or './')}">
  {social_tags(data, title, description)}
  {icon_links(data)}<meta name="color-scheme" content="dark light">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="{FONTS}">
  <link rel="stylesheet" href="theme.css">
  <link rel="stylesheet" href="styles.css">
  <script type="application/ld+json">{person_schema(data)}</script>"""


def header(data, language):
    name = pair(data, "name")
    nav = "".join(label("a", key, language, f' href="#{key}"') for key in ("projects", "experience", "contact"))
    toggles = ('<button id="lang-toggle" class="chip" type="button">EN</button>'
               + label("button", "theme", language, ' id="theme-toggle" class="chip" type="button"'))
    brand = f'<a class="brand" href="#top" data-ar="{escape(name[0])}" data-en="{escape(name[1])}">{escape(name[0] if language == "ar" else name[1])}</a>'
    return f'<header class="site-header">{brand}<nav aria-label="Sections">{nav}</nav><div class="toggles">{toggles}</div></header>'


def page_body(data, language):
    return "".join([hero(data, language), text_section(data, "about", language), projects(data, language),
                    experience(data, language), skills(data, language), text_section(data, "now", language),
                    contact(data, language)])


def build_page(data, settings):
    language = data.get("default_lang", "ar")
    direction = "rtl" if language == "ar" else "ltr"
    body = page_body(data, language)
    stars = '<canvas id="stars" aria-hidden="true"></canvas>' if settings["stars"] else ""
    return f"""<!DOCTYPE html>
<html lang="{language}" dir="{direction}" data-theme="{settings['default_mode']}">
<head>
  {head(data, language)}
</head>
<body>
  {label("a", "skip", language, ' class="skip" href="#main"')}
  {stars}
  {header(data, language)}
  <main id="main">{body}</main>
  <footer class="site-footer"><span>© {escape(pair(data, "name")[1])}</span></footer>
  <script src="app.js" defer></script>
</body>
</html>
"""
