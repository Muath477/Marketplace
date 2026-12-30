import argparse
import json
import re
from pathlib import Path

from color_math import hex_to_rgb, rgb_to_oklch

CONCEPT_WORDS = {
    "aurora": "aurora gradient", "glassmorphism": "glass cards", "glass": "glass cards", "bento": "bento grid",
    "terminal": "fake terminal", "chatbot": "AI chat bubble", "chat bubble": "AI chat bubble", "counter": "ticking counters",
    "preloader": "blocking preloader", "loader": "blocking preloader", "marquee": "endless marquee",
    "skill bar": "skill bars", "neon": "neon glow", "glow": "glow gradients", "cream": "cream and terracotta",
    "terracotta": "cream and terracotta", "particles": "particle background", "typewriter": "typewriter hero",
}
COPY_WORDS = ("passionate", "pixel-perfect", "crafting digital", "شغوف", "تجارب رقمية")
TELL_COLORS = {"cream background": "#f4f1ea", "terracotta accent": "#d97757"}


def near(color, target, limit=0.03):
    first, second = rgb_to_oklch(hex_to_rgb(color)), rgb_to_oklch(hex_to_rgb(target))
    hue_gap = abs((first[2] - second[2] + 180) % 360 - 180)
    warm_enough = first[1] >= 0.6 * second[1]
    return warm_enough and abs(first[0] - second[0]) < limit and abs(first[1] - second[1]) < 0.012 and hue_gap < 25


def color_hits(css):
    colors = set(re.findall(r"#[0-9a-fA-F]{6}\b", css))
    return [f"{name} ({color})" for name, target in TELL_COLORS.items() for color in colors if near(color, target)]


def css_hits(css):
    hits = color_hits(css)
    if re.search(r"text-transform:\s*uppercase[^}]*letter-spacing|letter-spacing[^}]*text-transform:\s*uppercase", css):
        hits.append("tracked all-caps labels")
    if len(re.findall(r"backdrop-filter", css)) > 3:
        hits.append("glass cards (backdrop-filter used often)")
    if len(re.findall(r"radial-gradient", css)) > 3:
        hits.append("many radial gradient washes")
    if "marquee" in css:
        hits.append("endless marquee")
    return hits


def html_hits(html):
    hits = []
    text = re.sub(r"<[^>]+>", " ", html)
    if len(re.findall(r"\s·\s", text)) > 6:
        hits.append("meta strings joined with middle dots")
    if len(re.findall(r">\s*0[1-9]\s*<", html)) > 3:
        hits.append("01 / 02 / 03 numbering (check it is a real sequence)")
    hits += [f"copy cliché: {word}" for word in COPY_WORDS if word in text.lower()]
    if "Loading" in text:
        hits.append("a widget that shows Loading")
    return hits


def concept_hits(concept):
    lowered = concept.lower()
    return sorted({name for word, name in CONCEPT_WORDS.items() if re.search(rf"\b{re.escape(word)}\b", lowered)})


def check_cliches(site_dir=None, concept_text=""):
    hits = concept_hits(concept_text) if concept_text else []
    if site_dir:
        root = Path(site_dir)
        css = "\n".join(path.read_text(encoding="utf-8", errors="ignore") for path in root.glob("*.css"))
        html = "\n".join(path.read_text(encoding="utf-8", errors="ignore") for path in root.glob("*.html"))
        hits += css_hits(css) + html_hits(html)
    return {"hits": hits, "verdict": "rethink" if len(hits) >= 2 else "ok",
            "rule": "Two or more clichés send the concept back. One is fine if the person chose it."}


def main():
    parser = argparse.ArgumentParser(description="Find market clichés in a built site or a concept description")
    parser.add_argument("--site")
    parser.add_argument("--concept", default="")
    args = parser.parse_args()
    print(json.dumps(check_cliches(args.site, args.concept), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
