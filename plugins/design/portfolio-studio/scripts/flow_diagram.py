from bilingual import escape

LINE_HEIGHT = 20
NODE_PADDING = 14
ROW_GAP = 14
COLUMN_GAP = 48
CHAR_WIDTH = 8
SIDE_PADDING = 18
MAX_CHARS = 16


def parse_columns(line):
    return [[name.strip() for name in part.split("|") if name.strip()] for part in line.split("->") if part.strip()]


def wrap(name):
    lines, current = [], ""
    for word in name.split():
        if current and len(current) + 1 + len(word) > MAX_CHARS:
            lines.append(current)
            current = word
        else:
            current = f"{current} {word}".strip()
    return lines + [current] if current else lines


def node_height(lines):
    return len(lines) * LINE_HEIGHT + NODE_PADDING * 2


def column_boxes(names, x, total_height):
    wrapped = [wrap(name) for name in names]
    width = max(SIDE_PADDING * 2 + max(len(line) for line in lines) * CHAR_WIDTH for lines in wrapped)
    stack = sum(node_height(lines) for lines in wrapped) + ROW_GAP * (len(wrapped) - 1)
    y = (total_height - stack) / 2
    boxes = []
    for lines in wrapped:
        boxes.append((x, y, width, node_height(lines), lines))
        y += node_height(lines) + ROW_GAP
    return boxes, width


def layout(columns):
    stacks = [sum(node_height(wrap(name)) for name in names) + ROW_GAP * (len(names) - 1) for names in columns]
    height = max(stacks)
    boxes, x = [], 0
    for names in columns:
        column, width = column_boxes(names, x, height)
        boxes.append(column)
        x += width + COLUMN_GAP
    return boxes, x - COLUMN_GAP, height


def mirrored(boxes, total):
    return [[(total - x - width, y, width, height, lines) for x, y, width, height, lines in column] for column in boxes]


def edge_class(column, gate):
    if gate is None:
        return "wire"
    if column + 1 > gate:
        return "wire after"
    return "wire into" if column + 1 == gate else "wire"


def edge(start, end, rtl, kind="wire"):
    x1, y1, w1, h1, _ = start
    x2, y2, w2, h2, _ = end
    from_x, to_x = (x1, x2 + w2) if rtl else (x1 + w1, x2)
    from_y, to_y = y1 + h1 / 2, y2 + h2 / 2
    middle = (from_x + to_x) / 2
    return f'<path class="{kind}" pathLength="100" d="M{from_x:.0f},{from_y:.0f} C{middle:.0f},{from_y:.0f} {middle:.0f},{to_y:.0f} {to_x:.0f},{to_y:.0f}"/>'


def text_direction(text):
    for letter in text:
        if "\u0600" <= letter <= "\u06ff":
            return "rtl"
        if letter.isascii() and letter.isalpha():
            return "ltr"
    return "ltr"


def node_kind(column, last, gate):
    if column == gate:
        return "node gate"
    if column == 0:
        return "node start"
    return "node end" if column == last else "node"


def node(box, kind):
    x, y, width, height, lines = box
    top = y + NODE_PADDING + LINE_HEIGHT * 0.72
    spans = "".join(f'<tspan x="{x + width / 2:.0f}" y="{top + index * LINE_HEIGHT:.0f}" direction="{text_direction(line)}">{escape(line)}</tspan>'
                    for index, line in enumerate(lines))
    return f'<g class="{kind}" tabindex="0"><rect x="{x:.0f}" y="{y:.0f}" width="{width:.0f}" height="{height:.0f}" rx="10"/><text>{spans}</text></g>'


def flow_svg(line, rtl, label, gate=None):
    columns = parse_columns(line)
    if not columns:
        return ""
    boxes, width, height = layout(columns)
    if rtl:
        boxes = mirrored(boxes, width)
    last = len(boxes) - 1
    wires = [edge(a, b, rtl, edge_class(index, gate)) for index, (left, right) in enumerate(zip(boxes, boxes[1:]))
             for a in left for b in right]
    nodes = [node(box, node_kind(index, last, gate)) for index, column in enumerate(boxes) for box in column]
    return (f'<svg class="flow" viewBox="-2 -2 {width + 4:.0f} {height + 4:.0f}" role="img" aria-label="{escape(label)}">'
            f'{"".join(wires)}{"".join(nodes)}</svg>')


def flow_list(line):
    rows = "".join("<li>" + "".join(f'<span dir="auto">{escape(name)}</span>' for name in names) + "</li>" for names in parse_columns(line))
    return f'<ol class="flow-list">{rows}</ol>'


def diagram(project):
    arabic = project.get("diagram_ar") or project.get("diagram", "")
    english = project.get("diagram_en") or project.get("diagram", "")
    if not arabic and not english:
        return ""
    arabic, english = arabic or english, english or arabic
    gate = int(project["gate"]) if project.get("gate") else None
    gate_attribute = f' data-gate="{gate}"' if gate is not None else ""
    return (f'<figure class="diagram"{gate_attribute}><div class="only-ar">{flow_svg(arabic, True, "مخطط النظام", gate)}{flow_list(arabic)}</div>'
            f'<div class="only-en">{flow_svg(english, False, "System diagram", gate)}{flow_list(english)}</div></figure>')
