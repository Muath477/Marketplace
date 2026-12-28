import math

from deck_text import apply_digits, attribute

CHART_WIDTH = 1120
CHART_HEIGHT = 380
PLOT_LEFT = 40
PLOT_RIGHT = CHART_WIDTH - 40
PLOT_TOP = 60
PLOT_BOTTOM = CHART_HEIGHT - 70
SERIES_COLORS = ["var(--accent)", "var(--fg)", "var(--muted)"]


def nice_top(value):
    if value <= 0:
        return 1
    magnitude = 10 ** math.floor(math.log10(value))
    for step in (1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10):
        if value <= step * magnitude:
            return step * magnitude
    return 10 * magnitude


def number_label(value, unit, digits_mode):
    text = f"{value:g}"
    return apply_digits(text + unit, digits_mode)


def legend_svg(series):
    if len(series) < 2:
        return ""
    parts = []
    for index, item in enumerate(series):
        x = PLOT_RIGHT - index * 220
        parts.append(
            f'<rect x="{x - 200}" y="8" width="20" height="20" rx="4" fill="{SERIES_COLORS[index]}"/>'
            f'<text x="{x - 172}" y="26" text-anchor="start">{attribute(item["name"])}</text>'
        )
    return "".join(parts)


def bar_svg(labels, series, unit, digits_mode):
    top = nice_top(max(max(item["values"]) for item in series))
    plot_height = PLOT_BOTTOM - PLOT_TOP
    group_width = (PLOT_RIGHT - PLOT_LEFT) / len(labels)
    bar_width = min(110, group_width * 0.7 / len(series))
    parts = [f'<line x1="{PLOT_LEFT}" y1="{PLOT_BOTTOM}" x2="{PLOT_RIGHT}" y2="{PLOT_BOTTOM}" stroke="var(--line)" stroke-width="3"/>']
    for group, label in enumerate(labels):
        center = PLOT_LEFT + group_width * (group + 0.5)
        for index, item in enumerate(series):
            value = item["values"][group]
            height = plot_height * value / top
            x = center + (index - (len(series) - 1) / 2) * bar_width - bar_width / 2
            parts.append(f'<rect x="{x:.1f}" y="{PLOT_BOTTOM - height:.1f}" width="{bar_width - 6:.1f}" height="{height:.1f}" rx="6" fill="{SERIES_COLORS[index]}"/>')
            parts.append(f'<text x="{x + (bar_width - 6) / 2:.1f}" y="{PLOT_BOTTOM - height - 10:.1f}" text-anchor="middle" font-weight="700">{number_label(value, unit, digits_mode)}</text>')
        parts.append(f'<text x="{center:.1f}" y="{PLOT_BOTTOM + 38}" text-anchor="middle">{attribute(apply_digits(str(label), digits_mode))}</text>')
    return "".join(parts)


def line_svg(labels, series, unit, digits_mode):
    top = nice_top(max(max(item["values"]) for item in series))
    plot_height = PLOT_BOTTOM - PLOT_TOP
    step = (PLOT_RIGHT - PLOT_LEFT - 80) / max(1, len(labels) - 1)
    parts = [f'<line x1="{PLOT_LEFT}" y1="{PLOT_BOTTOM}" x2="{PLOT_RIGHT}" y2="{PLOT_BOTTOM}" stroke="var(--line)" stroke-width="3"/>']
    for index, label in enumerate(labels):
        x = PLOT_LEFT + 40 + step * index
        parts.append(f'<text x="{x:.1f}" y="{PLOT_BOTTOM + 38}" text-anchor="middle">{attribute(apply_digits(str(label), digits_mode))}</text>')
    for series_index, item in enumerate(series):
        points = []
        for index, value in enumerate(item["values"]):
            x = PLOT_LEFT + 40 + step * index
            y = PLOT_BOTTOM - plot_height * value / top
            points.append((x, y, value))
        path = " ".join(f"{x:.1f},{y:.1f}" for x, y, _ in points)
        color = SERIES_COLORS[series_index]
        parts.append(f'<polyline points="{path}" fill="none" stroke="{color}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>')
        for x, y, value in points:
            parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="9" fill="{color}"/>')
            parts.append(f'<text x="{x:.1f}" y="{y - 18:.1f}" text-anchor="middle" font-weight="700">{number_label(value, unit, digits_mode)}</text>')
    return "".join(parts)


def chart_svg(kind, labels, series, unit, digits_mode, description):
    drawer = bar_svg if kind == "bar" else line_svg
    return (
        f'<svg class="chart__svg" viewBox="0 0 {CHART_WIDTH} {CHART_HEIGHT}" role="img" aria-label="{attribute(description)}">'
        f"{legend_svg(series)}{drawer(labels, series, unit, digits_mode)}</svg>"
    )
