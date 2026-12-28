from pptx.enum.text import MSO_ANCHOR, PP_ALIGN

from deck_qr import qr_png
from pptx_parts import HEIGHT, INNER, MARGIN, WIDTH, Frame, Look, px

CONTENT_WIDTH = INNER - 40


def side_bar(writer, slide, width):
    writer.box(slide, Frame(0, 0, width, HEIGHT), writer.palette.accent)


def layout_title(writer, slide, spec, number):
    palette = writer.palette
    side_bar(writer, slide, 40)
    y = 190
    if spec.get("kicker"):
        kicker_look = Look(26, palette.accent, bold=True)
        writer.label(slide, spec["kicker"], Frame(120, y, 900, 36), kicker_look)
        y += 56
    writer.label(slide, spec["title"], Frame(120, y, 1000, 170), Look(60, bold=True, spacing=1.05))
    y += 190
    if spec.get("subtitle"):
        writer.label(slide, spec["subtitle"], Frame(120, y, 1000, 80), Look(28, palette.muted))
    if spec.get("meta"):
        writer.label(slide, spec["meta"], Frame(120, 640, 1000, 28), Look(18, palette.muted))


def layout_section(writer, slide, spec, number):
    palette = writer.palette
    writer.box(slide, Frame(0, 0, WIDTH, HEIGHT), palette.surface)
    side_bar(writer, slide, 40)
    number_look = Look(72, palette.accent, bold=True)
    writer.label(slide, spec["section_number"], Frame(120, 200, 600, 100), number_look)
    writer.label(slide, spec["title"], Frame(120, 310, 1000, 110), Look(54, bold=True))
    if spec.get("subtitle"):
        writer.label(slide, spec["subtitle"], Frame(120, 430, 1000, 60), Look(28, palette.muted))


def layout_statement(writer, slide, spec, number):
    look = Look(56, bold=True, anchor=MSO_ANCHOR.MIDDLE, spacing=1.1)
    writer.label(slide, spec["title"], Frame(120, 190, 1040, 260), look)
    if spec.get("support"):
        support_look = Look(28, writer.palette.muted)
        writer.label(slide, spec["support"], Frame(120, 470, 1040, 60), support_look)
    writer.foot(slide, spec, number)


def layout_bullets(writer, slide, spec, number):
    writer.head(slide, spec, number)
    writer.bullets(slide, spec["points"], Frame(MARGIN + 20, 180, CONTENT_WIDTH, 440), 30)


def layout_verdict(writer, slide, text):
    palette = writer.palette
    writer.box(slide, Frame(MARGIN, 590, INNER, 56), palette.accent)
    look = Look(26, palette.on_accent, bold=True, anchor=MSO_ANCHOR.MIDDLE)
    writer.label(slide, text, Frame(MARGIN + 24, 590, INNER - 48, 56), look)


def layout_columns(writer, slide, spec, number):
    writer.head(slide, spec, number)
    width = CONTENT_WIDTH // 2
    filled = spec["layout"] == "compare"
    writer.column(slide, spec["left"], Frame(MARGIN, 0, width, 0), filled)
    writer.column(slide, spec["right"], Frame(MARGIN + width + 40, 0, width, 0), filled)
    if spec.get("verdict"):
        layout_verdict(writer, slide, spec["verdict"])


def layout_big_number(writer, slide, spec, number):
    writer.head(slide, spec, number)
    number_look = Look(150, writer.palette.accent, bold=True, anchor=MSO_ANCHOR.MIDDLE)
    writer.label(slide, spec["number"], Frame(MARGIN + 20, 190, CONTENT_WIDTH, 190), number_look)
    caption_frame = Frame(MARGIN + 20, 400, CONTENT_WIDTH, 60)
    writer.label(slide, spec["caption"], caption_frame, Look(34, bold=True))
    if spec.get("support"):
        support_frame = Frame(MARGIN + 20, 475, CONTENT_WIDTH, 50)
        writer.label(slide, spec["support"], support_frame, Look(24, writer.palette.muted))


def quote_attribution(spec):
    by = spec.get("by", "")
    role = spec.get("role", "")
    if by and role:
        return f"{by} · {role}"
    return by or role


def layout_quote(writer, slide, spec, number):
    look = Look(48, bold=True, anchor=MSO_ANCHOR.MIDDLE, spacing=1.15)
    writer.label(slide, spec["quote"], Frame(140, 170, 1000, 300), look)
    attribution = quote_attribution(spec)
    if attribution:
        attribution_look = Look(26, writer.palette.accent, bold=True)
        writer.label(slide, attribution, Frame(140, 500, 1000, 40), attribution_look)
    writer.foot(slide, spec, number)


def layout_agenda(writer, slide, spec, number):
    writer.head(slide, spec, number)
    palette = writer.palette
    middle = MSO_ANCHOR.MIDDLE
    digit_look = Look(40, palette.accent, bold=True, anchor=middle, align=PP_ALIGN.CENTER)
    item_look = Look(32, anchor=MSO_ANCHOR.MIDDLE)
    for index, entry in enumerate(spec["items"]):
        y = 190 + index * 84
        writer.label(slide, str(index + 1), Frame(MARGIN + 20, y, 60, 56), digit_look)
        writer.label(slide, entry, Frame(MARGIN + 110, y, INNER - 130, 56), item_look)


def layout_code(writer, slide, spec, number):
    writer.head(slide, spec, number)
    height = min(60 + (spec["code"].rstrip().count("\n") + 1) * 30, 400)
    writer.box(slide, Frame(MARGIN, 180, INNER, height), writer.palette.surface)
    look = Look(20, code=True, align=PP_ALIGN.LEFT, spacing=1.2)
    code_frame = Frame(MARGIN + 32, 205, INNER - 64, height - 50)
    code = writer.label(slide, spec["code"].rstrip(), code_frame, look)
    for paragraph in code.text_frame.paragraphs:
        paragraph.alignment = PP_ALIGN.LEFT
    if spec.get("caption"):
        caption_frame = Frame(MARGIN, 204 + height, INNER, 40)
        writer.label(slide, spec["caption"], caption_frame, Look(24, writer.palette.muted))


def closing_qr(writer, slide, qr, number):
    target = writer.temp / f"qr-{number}.png"
    qr_png(qr["url"], target)
    side = 240
    left = px(writer.left(Frame(850, 0, side, 0)))
    slide.shapes.add_picture(str(target), left, px(200), px(side), px(side))
    if qr.get("caption"):
        look = Look(20, writer.palette.muted, align=PP_ALIGN.CENTER)
        writer.label(slide, qr["caption"], Frame(850, 460, side, 36), look)


def layout_closing(writer, slide, spec, number):
    palette = writer.palette
    side_bar(writer, slide, 40)
    qr = spec.get("qr")
    text_width = 700 if qr else 1000
    title_look = Look(56, bold=True, spacing=1.05)
    writer.label(slide, spec["title"], Frame(120, 150, text_width, 140), title_look)
    y = 300
    if spec.get("subtitle"):
        subtitle_frame = Frame(120, y, text_width, 50)
        writer.label(slide, spec["subtitle"], subtitle_frame, Look(28, palette.muted))
        y += 70
    for contact in spec.get("contacts", []):
        line = f"{contact['label']}: {contact['value']}"
        writer.label(slide, line, Frame(120, y, text_width, 40), Look(26, bold=True))
        y += 52
    if qr:
        closing_qr(writer, slide, qr, number)
