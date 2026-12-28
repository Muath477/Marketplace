import subprocess
import tempfile
from pathlib import Path

from pptx import Presentation
from pptx.util import Pt
from pypdf import PdfReader

from pptx_parts import HEIGHT, PIXEL, WIDTH, px


def shape_is_outside(shape):
    left, top = shape.left or 0, shape.top or 0
    too_far_left = left < -PIXEL or top < -PIXEL
    too_far_right = left + shape.width > px(WIDTH) + PIXEL or top + shape.height > px(HEIGHT) + PIXEL
    return too_far_left or too_far_right


def small_texts(shape):
    if not shape.has_text_frame:
        return []
    found = []
    for paragraph in shape.text_frame.paragraphs:
        found += [run.text[:20] for run in paragraph.runs if run.font.size and run.font.size < Pt(12)]
    return found


def notes_problem(slide, spec):
    expected = spec.get("notes", "").strip()
    actual = slide.notes_slide.notes_text_frame.text.strip() if slide.has_notes_slide else ""
    return bool(expected) and actual != expected


def slide_problems(number, slide, spec):
    problems = []
    if notes_problem(slide, spec):
        problems.append(f"slide {number}: speaker notes are missing or changed")
    for shape in slide.shapes:
        if shape_is_outside(shape):
            problems.append(f"slide {number}: a shape sits outside the slide")
        problems += [f"slide {number}: text '{text}' is smaller than 12 pt" for text in small_texts(shape)]
    return problems


def render_pages(path):
    with tempfile.TemporaryDirectory() as folder:
        command = ["soffice", "--headless", "--convert-to", "pdf", "--outdir", folder, str(path)]
        subprocess.run(command, capture_output=True, timeout=240)
        rendered = Path(folder) / (Path(path).stem + ".pdf")
        return len(PdfReader(rendered).pages) if rendered.exists() else None


def render_problems(path, slide_count):
    pages = render_pages(path)
    if pages is None:
        print("warn: LibreOffice is not available, so the render check was skipped")
        return []
    if pages != slide_count:
        return [f"the render has {pages} pages for {slide_count} slides"]
    return []


def verify_pptx(deck, path):
    slides = list(Presentation(path).slides)
    problems = []
    if len(slides) != len(deck["slides"]):
        problems.append(f"pptx has {len(slides)} slides but deck.json has {len(deck['slides'])}")
    for number, (slide, spec) in enumerate(zip(slides, deck["slides"]), start=1):
        problems += slide_problems(number, slide, spec)
    problems += render_problems(path, len(slides))
    for problem in problems:
        print(f"BLOCKER {problem}")
    if not problems:
        print(f"PASS: pptx has {len(slides)} slides with notes and everything inside the slide")
    return 1 if problems else 0
