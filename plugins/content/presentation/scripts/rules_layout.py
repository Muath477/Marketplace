from rules_core import (
    BARE_LAYOUTS,
    EDGE_MARGIN,
    GENERIC_GRACE,
    GENERIC_TITLES,
    MAX_CODE_LINES,
    MAX_POINT_WORDS,
    MAX_POINTS,
    MAX_TITLE_WORDS,
    MIN_BODY_PX,
    MIN_CHART_TEXT_PX,
    MIN_CODE_PX,
    MIN_FINE_PX,
    MIN_TITLE_PX,
    SKIP_NOTES_LAYOUTS,
    SLIDE_HEIGHT,
    SLIDE_WIDTH,
    SOURCE_LAYOUTS,
    WORDS_BLOCK,
    WORDS_WARN,
    finding,
    snippet,
    word_count,
)


def is_outside(rect):
    return rect["left"] < -0.5 or rect["top"] < -0.5 or rect["right"] > SLIDE_WIDTH + 0.5 or rect["bottom"] > SLIDE_HEIGHT + 0.5


def is_near_edge(rect):
    return (
        rect["left"] < EDGE_MARGIN
        or rect["top"] < EDGE_MARGIN
        or rect["right"] > SLIDE_WIDTH - EDGE_MARGIN
        or rect["bottom"] > SLIDE_HEIGHT - 20
    )


def check_slide_fit(slide):
    found = []
    number = slide["index"]
    if slide["overflowing"]:
        message = "content is taller or wider than the slide; cut words or split the slide"
        found.append(finding("BLOCKER", "overflow", message, number))
    for entry in slide["texts"]:
        name = snippet(entry["text"])
        if is_outside(entry["rect"]):
            found.append(finding("BLOCKER", "overflow", f"'{name}' runs off the slide", number))
        elif is_near_edge(entry["rect"]) and slide["layout"] != "image":
            found.append(finding("warn", "margins", f"'{name}' is closer than {EDGE_MARGIN}px to the edge", number))
    return found


def area(rect):
    return max(0, rect["right"] - rect["left"]) * max(0, rect["bottom"] - rect["top"])


def overlap(first, second):
    width = min(first["right"], second["right"]) - max(first["left"], second["left"])
    height = min(first["bottom"], second["bottom"]) - max(first["top"], second["top"])
    return width * height if width > 0 and height > 0 else 0


def check_overlap(slide):
    found = []
    items = [(entry["text"], entry["rect"]) for entry in slide["texts"]]
    for index, (first_name, first_rect) in enumerate(items):
        for second_name, second_rect in items[index + 1:]:
            smaller = min(area(first_rect), area(second_rect))
            if smaller > 0 and overlap(first_rect, second_rect) / smaller > 0.05:
                message = f"'{snippet(first_name)}' overlaps '{snippet(second_name)}'"
                found.append(finding("BLOCKER", "overlap", message, slide["index"]))
    return found


def check_type_sizes(slide):
    found = []
    number = slide["index"]
    minimums = {"title": MIN_TITLE_PX, "fine": MIN_FINE_PX, "code": MIN_CODE_PX}
    for entry in slide["texts"]:
        size = entry["fontPx"]
        minimum = minimums.get(entry["role"], MIN_BODY_PX)
        if size < minimum:
            message = f"'{snippet(entry['text'])}' is {size:.0f}px, needs {minimum}px or more for a projector"
            found.append(finding("BLOCKER", "type-size", message, number))
    smallest = slide["smallestChartTextPx"]
    if smallest and smallest < MIN_CHART_TEXT_PX:
        message = f"chart labels are {smallest:.0f}px, need {MIN_CHART_TEXT_PX}px or more"
        found.append(finding("BLOCKER", "type-size", message, number))
    return found


def check_word_total(slide):
    number = slide["index"]
    words = sum(word_count(entry["text"]) for entry in slide["texts"] if entry["role"] not in ("fine", "code"))
    if words > WORDS_BLOCK:
        message = f"{words} words on one slide; nobody reads that while you speak, cut to {WORDS_WARN} or split it"
        return [finding("BLOCKER", "density", message, number)]
    if words > WORDS_WARN:
        return [finding("warn", "density", f"{words} words on one slide; aim for {WORDS_WARN} or fewer", number)]
    return []


def check_points(slide):
    found = []
    number = slide["index"]
    if len(slide["points"]) > MAX_POINTS:
        found.append(finding("warn", "density", f"{len(slide['points'])} bullets; keep to {MAX_POINTS} or fewer", number))
    for point in slide["points"]:
        if word_count(point) > MAX_POINT_WORDS:
            message = f"bullet '{snippet(point)}' has {word_count(point)} words; make it a short phrase"
            found.append(finding("warn", "density", message, number))
    return found


def check_density(slide):
    if slide["layout"] in BARE_LAYOUTS:
        return []
    found = check_word_total(slide) + check_points(slide)
    if slide["layout"] == "code" and slide["codeLines"] > MAX_CODE_LINES:
        message = f"{slide['codeLines']} lines of code; show the part that matters, {MAX_CODE_LINES} lines at most"
        found.append(finding("warn", "density", message, slide["index"]))
    return found


def is_generic_title(title):
    return title.strip().lower().rstrip("؟?:") in GENERIC_TITLES or word_count(title) < 3


def check_titles(slide):
    found = []
    number = slide["index"]
    title = slide["title"]
    if not title:
        return found
    if slide["layout"] not in GENERIC_GRACE and is_generic_title(title):
        message = f"title '{snippet(title)}' names a topic; state the point of the slide as a sentence"
        found.append(finding("warn", "titles", message, number))
    if word_count(title) > MAX_TITLE_WORDS:
        message = f"title has {word_count(title)} words; keep it to {MAX_TITLE_WORDS} or fewer"
        found.append(finding("warn", "titles", message, number))
    only_thanks = title.strip().lower().rstrip("؟?!") in GENERIC_TITLES
    if slide["layout"] == "closing" and only_thanks and not slide["hasNextStep"]:
        message = "the closing slide only says thanks; add the next step, contact or link"
        found.append(finding("warn", "structure", message, number))
    return found


def check_notes_and_sources(slide):
    found = []
    number = slide["index"]
    if slide["layout"] not in SKIP_NOTES_LAYOUTS and not slide["notes"].strip():
        found.append(finding("warn", "notes", "no speaker notes", number))
    if slide["layout"] in SOURCE_LAYOUTS and not slide["hasSource"]:
        found.append(finding("warn", "sources", f"a {slide['layout']} slide needs a source line", number))
    return found
