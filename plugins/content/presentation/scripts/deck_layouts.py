from html import escape

from deck_charts import chart_svg
from deck_qr import qr_svg
from deck_text import attribute, clean

HIGHLIGHT_ATTRIBUTE = ' class="is-highlight"'
TITLELESS_LAYOUTS = ["title", "section", "statement", "quote", "closing"]
LAYOUT_FIELDS = {
    "title": ["title"],
    "section": ["title"],
    "statement": ["title"],
    "bullets": ["title", "points"],
    "two-column": ["title", "left", "right"],
    "compare": ["title", "left", "right"],
    "big-number": ["title", "number", "caption"],
    "quote": ["quote"],
    "image": ["image", "alt"],
    "table": ["title", "columns", "rows"],
    "timeline": ["title", "steps"],
    "chart": ["title", "kind", "labels", "series"],
    "agenda": ["title", "items"],
    "code": ["title", "code"],
    "closing": ["title"],
}


def points_html(points, digits_mode):
    items = []
    for point in points:
        if isinstance(point, dict):
            sub = "".join(f'<li data-role="body">{clean(text, digits_mode)}</li>' for text in point.get("sub", []))
            sub_html = f'<ul class="sub">{sub}</ul>' if sub else ""
            items.append(f'<li data-role="body">{clean(point["text"], digits_mode)}{sub_html}</li>')
        else:
            items.append(f'<li data-role="body">{clean(point, digits_mode)}</li>')
    return '<ul class="points">' + "".join(items) + "</ul>"


def column_html(column, digits_mode):
    heading = f'<h3 class="column__heading" data-role="body">{clean(column["heading"], digits_mode)}</h3>' if column.get("heading") else ""
    if column.get("image"):
        alt = attribute(column.get("alt", ""))
        return f'<div class="column column--image">{heading}<img src="{attribute(column["image"])}" alt="{alt}"></div>'
    return f'<div class="column">{heading}{points_html(column.get("points", []), digits_mode)}</div>'


def head_html(slide, digits_mode):
    return f'<header class="slide__head"><h2 class="title" data-role="title">{clean(slide["title"], digits_mode)}</h2></header>'


def foot_html(slide, number, digits_mode):
    source = slide.get("source", "").strip()
    source_html = f'<span class="source" data-role="fine">{clean(source, digits_mode)}</span>' if source else "<span></span>"
    return f'<footer class="slide__foot">{source_html}<span class="count" data-role="fine">{clean(number, digits_mode)}</span></footer>'


def title_body(slide, digits_mode):
    kicker = f'<p class="kicker" data-role="body">{clean(slide["kicker"], digits_mode)}</p>' if slide.get("kicker") else ""
    subtitle = f'<p class="subtitle" data-role="body">{clean(slide["subtitle"], digits_mode)}</p>' if slide.get("subtitle") else ""
    meta = f'<p class="meta" data-role="fine">{clean(slide["meta"], digits_mode)}</p>' if slide.get("meta") else ""
    logo = f'<img class="logo" src="{attribute(slide["logo"])}" alt="">' if slide.get("logo") else ""
    return f'{logo}<div class="hero">{kicker}<h1 class="title title--hero" data-role="title">{clean(slide["title"], digits_mode)}</h1>{subtitle}</div>{meta}'


def section_body(slide, digits_mode):
    number = f'<p class="section__number" data-role="title">{clean(slide["section_number"], digits_mode)}</p>'
    subtitle = f'<p class="subtitle" data-role="body">{clean(slide["subtitle"], digits_mode)}</p>' if slide.get("subtitle") else ""
    return f'<div class="hero">{number}<h2 class="title title--hero" data-role="title">{clean(slide["title"], digits_mode)}</h2>{subtitle}</div>'


def statement_body(slide, digits_mode):
    support = f'<p class="subtitle" data-role="body">{clean(slide["support"], digits_mode)}</p>' if slide.get("support") else ""
    return f'<div class="hero"><h2 class="title title--statement" data-role="title">{clean(slide["title"], digits_mode)}</h2>{support}</div>'


def bullets_body(slide, digits_mode):
    return points_html(slide["points"], digits_mode)


def two_column_body(slide, digits_mode):
    return f'<div class="columns">{column_html(slide["left"], digits_mode)}{column_html(slide["right"], digits_mode)}</div>'


def compare_body(slide, digits_mode):
    verdict = f'<p class="verdict" data-role="body">{clean(slide["verdict"], digits_mode)}</p>' if slide.get("verdict") else ""
    return f'<div class="columns columns--compare">{column_html(slide["left"], digits_mode)}{column_html(slide["right"], digits_mode)}</div>{verdict}'


def big_number_body(slide, digits_mode):
    support = f'<p class="support" data-role="body">{clean(slide["support"], digits_mode)}</p>' if slide.get("support") else ""
    return f'<div class="stat"><p class="stat__number" data-role="title">{clean(slide["number"], digits_mode)}</p><p class="stat__caption" data-role="body">{clean(slide["caption"], digits_mode)}</p>{support}</div>'


def quote_body(slide, digits_mode):
    by = clean(slide["by"], digits_mode) if slide.get("by") else ""
    role = f' <span class="quote__role">{clean(slide["role"], digits_mode)}</span>' if slide.get("role") else ""
    attribution = f'<p class="quote__by" data-role="body">{by}{role}</p>' if by else ""
    return f'<div class="hero"><blockquote class="quote" data-role="title">{clean(slide["quote"], digits_mode)}</blockquote>{attribution}</div>'


def image_body(slide, digits_mode):
    caption = f'<p class="image__caption" data-role="body">{clean(slide["caption"], digits_mode)}</p>' if slide.get("caption") else ""
    title = f'<h2 class="title image__title" data-role="title">{clean(slide["title"], digits_mode)}</h2>' if slide.get("title") else ""
    return (
        f'<div class="image__bg" data-role="bg"><img src="{attribute(slide["image"])}" alt="{attribute(slide["alt"])}"></div>'
        f'<div class="image__scrim"></div><div class="image__text">{title}{caption}</div>'
    )


def table_body(slide, digits_mode):
    highlight = slide.get("highlight_column", -1)
    header = "".join(f'<th data-role="body"{HIGHLIGHT_ATTRIBUTE if index == highlight else ""}>{clean(name, digits_mode)}</th>' for index, name in enumerate(slide["columns"]))
    rows = []
    for row in slide["rows"]:
        cells = "".join(f'<td data-role="body"{HIGHLIGHT_ATTRIBUTE if index == highlight else ""}>{clean(cell, digits_mode)}</td>' for index, cell in enumerate(row))
        rows.append(f"<tr>{cells}</tr>")
    return f'<table class="table"><thead><tr>{header}</tr></thead><tbody>{"".join(rows)}</tbody></table>'


def timeline_body(slide, digits_mode):
    steps = []
    for index, step in enumerate(slide["steps"], start=1):
        text = f'<p class="step__text" data-role="body">{clean(step["text"], digits_mode)}</p>' if step.get("text") else ""
        steps.append(f'<li class="step"><span class="step__dot" data-role="body">{clean(index, digits_mode)}</span><p class="step__label" data-role="body">{clean(step["label"], digits_mode)}</p>{text}</li>')
    return f'<ol class="steps">{"".join(steps)}</ol>'


def chart_body(slide, digits_mode):
    description = slide.get("takeaway") or slide["title"]
    svg = chart_svg(slide["kind"], slide["labels"], slide["series"], slide.get("unit", ""), digits_mode, description)
    takeaway = f'<p class="takeaway" data-role="body">{clean(slide["takeaway"], digits_mode)}</p>' if slide.get("takeaway") else ""
    return f'<figure class="chart">{svg}</figure>{takeaway}'


def agenda_body(slide, digits_mode):
    items = "".join(
        f'<li class="agenda__item"><span class="agenda__number" data-role="title">{clean(index, digits_mode)}</span><span data-role="body">{clean(item, digits_mode)}</span></li>'
        for index, item in enumerate(slide["items"], start=1)
    )
    return f'<ol class="agenda">{items}</ol>'


def code_body(slide, digits_mode):
    caption = f'<p class="code__caption" data-role="body">{clean(slide["caption"], digits_mode)}</p>' if slide.get("caption") else ""
    language = attribute(slide.get("language", ""))
    return f'<pre class="code" dir="ltr" data-language="{language}" data-role="code"><code>{escape(slide["code"].rstrip())}</code></pre>{caption}'


def closing_body(slide, digits_mode):
    subtitle = f'<p class="subtitle" data-role="body">{clean(slide["subtitle"], digits_mode)}</p>' if slide.get("subtitle") else ""
    contacts = "".join(
        f'<div class="contact"><dt data-role="body">{clean(contact["label"], digits_mode)}</dt><dd data-role="body">{clean(contact["value"], digits_mode)}</dd></div>'
        for contact in slide.get("contacts", [])
    )
    contacts_html = f'<dl class="contacts">{contacts}</dl>' if contacts else ""
    qr = slide.get("qr") or {}
    qr_html = ""
    if qr.get("url"):
        caption = f'<p class="qr__caption" data-role="body">{clean(qr["caption"], digits_mode)}</p>' if qr.get("caption") else ""
        qr_html = f'<div class="qr"><div class="qr__code" data-role="qr-code" data-url="{attribute(qr["url"])}">{qr_svg(qr["url"])}</div>{caption}</div>'
    return f'<div class="closing"><div class="hero"><h2 class="title title--hero" data-role="title">{clean(slide["title"], digits_mode)}</h2>{subtitle}{contacts_html}</div>{qr_html}</div>'


BODY_BUILDERS = {
    "title": title_body,
    "section": section_body,
    "statement": statement_body,
    "bullets": bullets_body,
    "two-column": two_column_body,
    "compare": compare_body,
    "big-number": big_number_body,
    "quote": quote_body,
    "image": image_body,
    "table": table_body,
    "timeline": timeline_body,
    "chart": chart_body,
    "agenda": agenda_body,
    "code": code_body,
    "closing": closing_body,
}

FULL_LAYOUTS = ["title", "section", "statement", "quote", "image", "closing"]


def slide_html(index, number, slide, digits_mode):
    layout = slide["layout"]
    body = BODY_BUILDERS[layout](slide, digits_mode)
    notes = clean(slide.get("notes", ""), "western")
    notes_html = f'<aside class="slide__notes" hidden>{notes}</aside>'
    if layout in FULL_LAYOUTS:
        inner = body
    else:
        inner = f'{head_html(slide, digits_mode)}<div class="slide__body">{body}</div>{foot_html(slide, number, digits_mode)}'
    return f'<section class="slide layout-{layout}" data-index="{index}" data-layout="{layout}" id="s{index}">{inner}{notes_html}</section>'
