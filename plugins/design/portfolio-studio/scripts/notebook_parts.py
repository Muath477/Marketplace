from bilingual import escape, label, pair, say, text_attributes
from page_shell import FONTS, head

GOOGLE_LINKS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n  '
                '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  '
                f'<link rel="stylesheet" href="{FONTS}">')
LOCAL_FONTS = ('<link rel="preload" href="fonts/plex-arabic-400.woff2" as="font" type="font/woff2" crossorigin>\n  '
               '<link rel="stylesheet" href="fonts.css">')

UI = {
    "work": ("المشاريع", "Work"),
    "how": ("كيف بنيته", "How it is built"),
    "decisions": ("قرارات وثمنها", "Decisions and trade-offs"),
    "cost": ("الثمن", "Trade-off"),
    "result": ("النتيجة", "Outcome"),
    "read": ("اقرأ كيف بنيته", "Read how it was built"),
    "back": ("ارجع للمشاريع", "All work"),
    "next": ("المشروع اللي بعده", "Next project"),
    "live": ("افتح الموقع", "Open the live site"),
    "code": ("شوف الكود", "Read the code"),
    "tools": ("الأدوات", "Tools"),
    "role": ("دوري", "My part"),
    "limits": ("حدود ما زالت", "Known limits"),
    "theme": ("فاتح / داكن", "Light / dark"),
    "built": ("الخطوط IBM Plex Sans Arabic وIBM Plex Mono.", "Set in IBM Plex Sans Arabic and IBM Plex Mono."),
}


def ui(tag, key, language, extra=""):
    arabic, english = UI[key]
    attributes, shown = text_attributes(arabic, english, language)
    return f"<{tag} {attributes}{extra}>{shown}</{tag}>"


COPY_ICON = ('<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/>'
             '<path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>')


def top_bar(data, language, home_link):
    name = pair(data, "name")
    attributes, shown = text_attributes(name[0], name[1], language)
    toggles = ('<button id="lang-toggle" class="text-button" type="button">EN</button>'
               + ui("button", "theme", language, ' id="theme-toggle" class="text-button" type="button"'))
    return f'<header class="top"><a class="home" href="{home_link}" {attributes}>{shown}</a><div class="toggles">{toggles}</div></header>'


def contact_links(data, language):
    links = []
    if data.get("email"):
        email = escape(data["email"])
        links.append(f'<a class="email" href="mailto:{email}">{email}</a>')
        links.append(f'<button class="copy" type="button" data-copy="{email}" aria-label="Copy email" title="Copy">{COPY_ICON}</button>')
    for key, shown in (("github", "GitHub"), ("linkedin", "LinkedIn")):
        if data.get(key):
            links.append(f'<a href="{escape(data[key])}" target="_blank" rel="noopener noreferrer">{shown}</a>')
    if data.get("resume"):
        links.append(label("a", "resume", language, f' href="{escape(data["resume"])}"'))
    return f'<p class="links">{"".join(links)}</p>'


def video(name, project, key, language):
    if not project.get(key):
        return ""
    base = f"assets/work/{escape(project[key])}"
    caption = say("figcaption", project, key, language)
    return (f'<figure class="shot"><div class="frame"><video src="{base}.mp4" poster="{base}.jpg" muted loop playsinline '
            f'preload="none" aria-label="{escape(name)}"></video></div>{caption}</figure>')


def page(data, language, title, body):
    direction = "rtl" if language == "ar" else "ltr"
    shell = head(data, language).replace(GOOGLE_LINKS, LOCAL_FONTS).replace("<title>", "<title>" + escape(title) + " | " if title else "<title>", 1)
    return f"""<!DOCTYPE html>
<html lang="{language}" dir="{direction}" data-theme="light">
<head>
  {shell}
  <link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt">
</head>
<body>
  {label("a", "skip", language, ' class="skip" href="#main"')}
  {body}
  <script src="app.js" defer></script>
</body>
</html>
"""


def footer(data, language):
    credit = ui("p", "built", language, ' class="credit"')
    return f'<footer class="foot">{contact_links(data, language)}{credit}</footer>'
