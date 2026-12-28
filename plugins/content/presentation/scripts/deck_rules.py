from rules_deck import check_deck_shape, check_digits, check_fonts, check_timing
from rules_layout import (
    check_density,
    check_notes_and_sources,
    check_overlap,
    check_slide_fit,
    check_titles,
    check_type_sizes,
)
from rules_media import check_arabic, check_contrast, check_images, check_placeholders, check_qr


def check_slide(slide, backdrop, decoded):
    found = check_slide_fit(slide) + check_overlap(slide) + check_type_sizes(slide) + check_density(slide)
    found += check_titles(slide) + check_notes_and_sources(slide) + check_images(slide)
    found += check_contrast(slide, backdrop) + check_arabic(slide) + check_qr(slide, decoded)
    return found + check_placeholders(slide)


def run_all(deck, backdrops, decoded_qrs):
    findings = check_deck_shape(deck) + check_timing(deck) + check_digits(deck) + check_fonts(deck)
    for slide, backdrop, decoded in zip(deck["slides"], backdrops, decoded_qrs):
        findings += check_slide(slide, backdrop, decoded)
    return findings
