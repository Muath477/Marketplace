from PIL import Image
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Pt

from pptx_parts import HEIGHT, INNER, MARGIN, WIDTH, Frame, Look, px, rgb


def cover_crop(path, ratio):
    width, height = Image.open(path).size
    current = width / height
    crop = {"left": 0.0, "right": 0.0, "top": 0.0, "bottom": 0.0}
    if current > ratio:
        crop["left"] = crop["right"] = (1 - ratio / current) / 2
    else:
        crop["top"] = crop["bottom"] = (1 - current / ratio) / 2
    return crop


def image_band_height(spec):
    return (110 if spec.get("title") else 0) + (70 if spec.get("caption") else 0)


def layout_image(writer, slide, spec, number):
    path = (writer.base / spec["image"]).resolve()
    picture = slide.shapes.add_picture(str(path), 0, 0, px(WIDTH), px(HEIGHT))
    crop = cover_crop(path, WIDTH / HEIGHT)
    picture.crop_left, picture.crop_right = crop["left"], crop["right"]
    picture.crop_top, picture.crop_bottom = crop["top"], crop["bottom"]
    picture._element.nvPicPr.cNvPr.set("descr", spec["alt"])
    band = image_band_height(spec)
    if band:
        writer.box(slide, Frame(0, HEIGHT - band, WIDTH, band), writer.palette.background)
        write_image_text(writer, slide, spec, HEIGHT - band + 20)


def write_image_text(writer, slide, spec, y):
    if spec.get("title"):
        writer.label(slide, spec["title"], Frame(MARGIN, y, INNER, 60), Look(36, bold=True))
        y += 62
    if spec.get("caption"):
        writer.label(slide, spec["caption"], Frame(MARGIN, y, INNER, 36), Look(24, writer.palette.muted))


def table_values(writer, spec):
    values = [spec["columns"]] + spec["rows"]
    highlight = spec.get("highlight_column", -1)
    if writer.rtl:
        values = [list(reversed(row)) for row in values]
        highlight = len(spec["columns"]) - 1 - highlight if highlight >= 0 else highlight
    return values, highlight


def cell_fill(palette, is_header, is_highlighted):
    if is_header:
        return palette.accent
    return palette.surface if is_highlighted else palette.background


def fill_cell(writer, cell, value, is_header, is_highlighted):
    palette = writer.palette
    cell.fill.solid()
    cell.fill.fore_color.rgb = rgb(cell_fill(palette, is_header, is_highlighted))
    cell.vertical_anchor = MSO_ANCHOR.MIDDLE
    paragraph = cell.text_frame.paragraphs[0]
    paragraph.add_run().text = writer.text(value)
    color = palette.on_accent if is_header else palette.foreground
    look = Look(24, color, is_header or is_highlighted, writer.start_alignment())
    writer.style_paragraph(paragraph, look, writer.rtl, writer.font)


def layout_table(writer, slide, spec, number):
    writer.head(slide, spec, number)
    rows, columns = len(spec["rows"]) + 1, len(spec["columns"])
    shape = slide.shapes.add_table(rows, columns, px(MARGIN), px(180), px(INNER), px(min(70 * rows, 440)))
    values, highlight = table_values(writer, spec)
    for row_index, row in enumerate(values):
        for column_index, value in enumerate(row):
            cell = shape.table.cell(row_index, column_index)
            fill_cell(writer, cell, value, row_index == 0, column_index == highlight)


def timeline_step(writer, slide, step, index, area):
    x, width = area
    palette = writer.palette
    dot_x = x + (width - 56) // 2
    writer.box(slide, Frame(dot_x, 236, 56, 56), palette.accent, MSO_SHAPE.OVAL)
    digit_look = Look(26, palette.on_accent, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    writer.label(slide, str(index + 1), Frame(dot_x, 236, 56, 56), digit_look)
    writer.label(slide, step["label"], Frame(x, 320, width, 44), Look(28, bold=True, align=PP_ALIGN.CENTER))
    if step.get("text"):
        text_look = Look(22, palette.muted, align=PP_ALIGN.CENTER)
        writer.label(slide, step["text"], Frame(x, 376, width, 100), text_look)


def layout_timeline(writer, slide, spec, number):
    writer.head(slide, spec, number)
    steps = spec["steps"]
    gap = 24
    width = (INNER - gap * (len(steps) - 1)) // len(steps)
    writer.box(slide, Frame(MARGIN, 262, INNER, 4), writer.palette.accent)
    for index, step in enumerate(steps):
        timeline_step(writer, slide, step, index, (MARGIN + index * (width + gap), width))


def chart_data(writer, spec):
    data = CategoryChartData()
    data.categories = [writer.text(label) for label in spec["labels"]]
    for series in spec["series"]:
        data.add_series(series["name"], series["values"])
    return data


def style_series(writer, chart, spec):
    palette = writer.palette
    shades = [palette.accent, palette.foreground, palette.muted]
    for index, series in enumerate(chart.plots[0].series):
        color = rgb(shades[index % len(shades)])
        if spec["kind"] == "bar":
            series.format.fill.solid()
            series.format.fill.fore_color.rgb = color
            continue
        series.format.line.color.rgb = color
        series.format.line.width = Pt(3)
        series.marker.format.fill.solid()
        series.marker.format.fill.fore_color.rgb = color


def style_chart(writer, chart, spec):
    palette = writer.palette
    chart.has_title = False
    chart.font.size = Pt(16)
    chart.font.color.rgb = rgb(palette.foreground)
    chart.has_legend = len(spec["series"]) > 1
    if chart.has_legend:
        chart.legend.position = XL_LEGEND_POSITION.BOTTOM
        chart.legend.include_in_layout = False
    chart.value_axis.has_major_gridlines = False
    chart.value_axis.format.line.fill.background()
    chart.category_axis.format.line.color.rgb = rgb(palette.muted)
    style_series(writer, chart, spec)
    if spec["kind"] == "bar":
        chart.plots[0].has_data_labels = True
        chart.plots[0].data_labels.font.size = Pt(16)
        chart.plots[0].data_labels.font.color.rgb = rgb(palette.foreground)


def layout_chart(writer, slide, spec, number):
    writer.head(slide, spec, number)
    kind = XL_CHART_TYPE.COLUMN_CLUSTERED if spec["kind"] == "bar" else XL_CHART_TYPE.LINE_MARKERS
    height = 400 if spec.get("takeaway") else 470
    frame = slide.shapes.add_chart(kind, px(MARGIN), px(170), px(INNER), px(height), chart_data(writer, spec))
    style_chart(writer, frame.chart, spec)
    if spec.get("takeaway"):
        takeaway_look = Look(28, writer.palette.accent, bold=True)
        writer.label(slide, spec["takeaway"], Frame(MARGIN, 590, INNER, 50), takeaway_look)
