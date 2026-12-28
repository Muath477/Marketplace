from rules_core import (
    ARABIC_INDIC_DIGITS,
    SKIP_COUNT_LAYOUTS,
    SPOKEN_WORDS_PER_MINUTE,
    WESTERN_DIGITS,
    finding,
    snippet,
    word_count,
)


def check_edges(layouts, deck):
    found = []
    if layouts[0] != "title":
        found.append(finding("warn", "structure", "the first slide is not a title slide"))
    if layouts[-1] != "closing":
        found.append(finding("warn", "structure", "the last slide is not a closing slide with a next step"))
    if deck["info"]["lang"] == "ar" and deck["info"]["direction"] != "rtl":
        found.append(finding("BLOCKER", "arabic", "page language is Arabic but direction is not rtl"))
    return found


def check_runs(layouts):
    found = []
    run = 1
    for index in range(1, len(layouts)):
        same = layouts[index] == layouts[index - 1] and layouts[index] not in ("section", "title")
        run = run + 1 if same else 1
        if run == 4:
            message = f"four {layouts[index]} slides in a row from slide {index - 2}; break the rhythm"
            found.append(finding("warn", "variety", message, index - 2))
    return found


def check_bullet_share(layouts):
    bullets = layouts.count("bullets")
    if len(layouts) >= 8 and bullets / len(layouts) > 0.5:
        message = f"{bullets} of {len(layouts)} slides are bullet lists; use a chart, number, comparison or image where it fits"
        return [finding("warn", "variety", message)]
    return []


def check_repeated_titles(deck):
    titles = [slide["title"] for slide in deck["slides"] if slide["title"]]
    repeated = sorted({title for title in titles if titles.count(title) > 1})
    return [finding("warn", "titles", f"the title '{snippet(title)}' appears on more than one slide") for title in repeated]


def check_deck_shape(deck):
    layouts = [slide["layout"] for slide in deck["slides"]]
    return check_edges(layouts, deck) + check_runs(layouts) + check_bullet_share(layouts) + check_repeated_titles(deck)


def check_timing(deck):
    minutes = deck["info"]["minutes"]
    slides = deck["slides"]
    content = [slide for slide in slides if slide["layout"] not in SKIP_COUNT_LAYOUTS]
    found = []
    if len(slides) > minutes:
        found.append(finding("warn", "timing", f"{len(slides)} slides in {minutes} minutes is more than one per minute"))
    if minutes >= 10 and len(content) < minutes / 4:
        message = f"only {len(content)} content slides for {minutes} minutes; each would need over 4 minutes"
        found.append(finding("warn", "timing", message))
    spoken = sum(word_count(slide["notes"]) for slide in slides) / SPOKEN_WORDS_PER_MINUTE
    if spoken > 0 and spoken > minutes * 1.15:
        message = f"speaker notes take about {spoken:.0f} minutes to say, over the {minutes} available"
        found.append(finding("warn", "timing", message))
    if spoken > 0 and spoken < minutes * 0.4:
        message = f"speaker notes cover about {spoken:.0f} of {minutes} minutes; add what you will say"
        found.append(finding("warn", "timing", message))
    return found


def all_texts(deck):
    texts = []
    for slide in deck["slides"]:
        texts += [entry["text"] for entry in slide["texts"]]
    return texts


def check_digits(deck):
    joined = " ".join(all_texts(deck))
    if ARABIC_INDIC_DIGITS.search(joined) and WESTERN_DIGITS.search(joined):
        return [finding("warn", "arabic", "both Arabic-Indic and Western digits appear in the deck; pick one style")]
    return []


def check_fonts(deck):
    used = set()
    for slide in deck["slides"]:
        used |= {entry["family"] for entry in slide["texts"]}
    generic = {"sans-serif", "serif", "monospace", "system-ui", "ui-monospace", "SF Mono", "Menlo", "Consolas"}
    missing = used - set(deck["fontsLoaded"]) - generic
    message = "font '{}' is not bundled with the deck; other computers will substitute it"
    return [finding("warn", "fonts", message.format(family)) for family in sorted(missing)]
