from bilingual import escape, pair, say, text_attributes
from flow_diagram import flow_svg

LAYERS = (
    ("decisions", "القرارات", "Decisions"),
    ("data", "تدفق البيانات", "Data flow"),
    ("tests", "الاختبارات", "Tests"),
    ("infra", "البنية", "Infrastructure"),
    ("shipped", "المنشور", "Shipped"),
)
WORDS = {
    "layers": ("الطبقات", "Layers"),
    "drag": ("اسحب الخط وشوف النظام ورا الشاشة", "Drag the line to see the system behind the screen"),
    "hold": ("اضغط مطولاً للسماح", "Press and hold to allow"),
    "reject": ("ارفض", "Reject"),
    "waiting": ("الطلب واقف عند الإنسان", "The request is waiting for a person"),
    "riyadh": ("الرياض", "Riyadh"),
    "local": ("الوقت في الرياض", "Time in Riyadh"),
}


def word(tag, key, language, extra=""):
    attributes, shown = text_attributes(*WORDS[key], language)
    return f"<{tag} {attributes}{extra}>{shown}</{tag}>"


def portrait_image(data, name):
    if data.get("portrait"):
        return f'<img src="assets/portrait.webp" alt="{name}" width="560" height="560" fetchpriority="high">'
    initials = "".join(part[0] for part in pair(data, "name")[1].split()[:2]).upper()
    return f'<span class="initials" aria-hidden="true">{escape(initials)}</span>'


def avatar_figure(data, language):
    name = escape(pair(data, "name")[1])
    return f"""<figure class="portrait" aria-label="{name}">
  <svg class="construction" viewBox="0 0 400 400" aria-hidden="true">
    <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8"/></pattern></defs>
    <circle class="hatched" cx="200" cy="190" r="150"/>
    <circle class="outline" cx="200" cy="190" r="150"/>
    <line class="axis" x1="10" y1="190" x2="390" y2="190"/>
    <line class="axis" x1="200" y1="10" x2="200" y2="390"/>
    <line class="dimension" x1="50" y1="372" x2="350" y2="372"/>
    <line class="tick" x1="50" y1="362" x2="50" y2="382"/><line class="tick" x1="350" y1="362" x2="350" y2="382"/>
  </svg>
  {portrait_image(data, name)}
  {word("figcaption", "riyadh", language, ' class="dimension-label"')}
</figure>"""


def proof_rows(data, language):
    arabic, english = pair(data, "proof")
    arabic = arabic.replace("؛", ";")
    rows = ""
    for letter, (ar_item, en_item) in zip("ABCDEF", zip(arabic.split(";"), english.split(";"))):
        layer, _, ar_text = ar_item.strip().partition(":")
        en_text = en_item.strip().partition(":")[2]
        text = say("span", {"t_ar": ar_text.strip(), "t_en": en_text.strip()}, "t", language)
        rows += f'<li class="layer-{escape(layer)}"><span class="rev">{letter}</span>{text}</li>'
    return f'<ol class="revisions">{rows}</ol>' if rows else ""


def title_block(data, language, links):
    return f"""<div class="title-block">
  {say("h1", data, "name", language)}
  {say("p", data, "role", language, ' class="role"')}
  {say("p", data, "headline", language, ' class="headline"')}
  {proof_rows(data, language)}
  {links}
  <p class="clock">{word("span", "local", language)} <time class="mono" data-zone="Asia/Riyadh">--:--</time></p>
</div>"""


def xray(project, language):
    base = f"assets/work/{escape(project['media'])}"
    arabic, english = pair(project, "diagram")
    plan = (f'<div class="only-ar">{flow_svg(arabic, True, "مخطط النظام")}</div>'
            f'<div class="only-en">{flow_svg(english, False, "System diagram")}</div>')
    attributes, shown = text_attributes(*WORDS["drag"], language)
    return f"""<figure class="xray" style="--x: 55%">
  <div class="xray-screen"><video src="{base}.mp4" poster="{base}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video></div>
  <div class="xray-plan" aria-hidden="true">{plan}</div>
  <span class="xray-line" aria-hidden="true"></span>
  <input class="xray-range" dir="ltr" type="range" min="0" max="100" value="55" aria-label="{escape(WORDS['drag'][1])}">
  <figcaption {attributes}>{shown}</figcaption>
</figure>"""


def gate_controls(project, language):
    if not project.get("gate"):
        return ""
    done = say("span", project, "gate_done", language, ' class="gate-done"')
    note = say("span", project, "gate_note", language, ' class="gate-note"')
    return f"""<div class="gate-panel">
  <button class="hold" type="button"><span class="ring" aria-hidden="true"></span>{word("span", "hold", language)}</button>
  <button class="refuse" type="button">{word("span", "reject", language)}</button>
  <p class="gate-status" aria-live="polite">{word("span", "waiting", language, ' class="gate-wait"')}{done}{note}</p>
</div>"""


def layers_panel(language):
    toggles = "".join(f'<button type="button" class="layer-toggle layer-{key}" aria-pressed="true" data-layer="{key}">'
                      f'<span class="swatch"></span><span data-ar="{ar}" data-en="{en}">{ar if language == "ar" else en}</span></button>'
                      for key, ar, en in LAYERS)
    title = word("p", "layers", language, ' class="layers-title"')
    return f'<aside class="layers" aria-label="Layers">{title}{toggles}</aside>'
