import argparse
import json
import sys
from pathlib import Path

from deck_build import number_sections
from pptx_basic_layouts import (
    layout_agenda,
    layout_big_number,
    layout_bullets,
    layout_closing,
    layout_code,
    layout_columns,
    layout_quote,
    layout_section,
    layout_statement,
    layout_title,
)
from pptx_data_layouts import layout_chart, layout_image, layout_table, layout_timeline
from pptx_verify import verify_pptx
from pptx_writer import Writer

LAYOUTS = {
    "title": layout_title,
    "section": layout_section,
    "statement": layout_statement,
    "bullets": layout_bullets,
    "two-column": layout_columns,
    "compare": layout_columns,
    "big-number": layout_big_number,
    "quote": layout_quote,
    "image": layout_image,
    "table": layout_table,
    "timeline": layout_timeline,
    "chart": layout_chart,
    "agenda": layout_agenda,
    "code": layout_code,
    "closing": layout_closing,
}


def build_presentation(deck, base):
    writer = Writer(deck, base)
    for number, spec in enumerate(number_sections(deck["slides"]), start=1):
        slide = writer.new_slide(spec.get("notes", ""))
        LAYOUTS[spec["layout"]](writer, slide, spec, number)
    properties = writer.presentation.core_properties
    properties.title = deck["title"]
    properties.author = deck.get("author", "")
    return writer.presentation


def main():
    parser = argparse.ArgumentParser(description="build or verify a PowerPoint file from deck.json")
    parser.add_argument("command", choices=["build", "verify"])
    parser.add_argument("deck_json")
    arguments = parser.parse_args()
    spec_path = Path(arguments.deck_json)
    deck = json.loads(spec_path.read_text(encoding="utf-8"))
    output = spec_path.parent / "export" / "deck.pptx"
    output.parent.mkdir(exist_ok=True)
    if arguments.command == "build":
        build_presentation(deck, spec_path.parent).save(output)
        print(output)
        return
    sys.exit(verify_pptx(deck, output))


if __name__ == "__main__":
    main()
