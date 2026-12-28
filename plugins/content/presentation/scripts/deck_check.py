import argparse
import io
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy
from PIL import Image

from deck_page import deck_info, with_deck
from deck_qr import decode_image
from deck_rules import run_all

COLLECT_SCRIPT = """
() => {
    const parseColor = value => (value.match(/[\\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);
    const overflows = (slide, body, code) => {
        const container = (body || slide).getBoundingClientRect();
        const outside = Array.from((body || slide).querySelectorAll('*')).some(element => {
            if (element.closest('svg') || element.closest('.slide__notes')) return false;
            const rect = element.getBoundingClientRect();
            return rect.bottom > container.bottom + 1 || rect.right > container.right + 1 || rect.left < container.left - 1;
        });
        const codeClipped = Boolean(code) && (code.scrollWidth > code.clientWidth + 1 || code.scrollHeight > code.clientHeight + 1);
        return outside || codeClipped;
    };
    const slides = [];
    for (const slide of document.querySelectorAll('.slide')) {
        const origin = slide.getBoundingClientRect();
        const relative = rect => ({left: rect.left - origin.left, top: rect.top - origin.top, right: rect.right - origin.left, bottom: rect.bottom - origin.top});
        const texts = [];
        for (const element of slide.querySelectorAll('*')) {
            if (element.closest('svg') || element.closest('.slide__notes')) continue;
            const ownNodes = Array.from(element.childNodes).filter(node => node.nodeType === 3 && node.textContent.trim());
            if (!ownNodes.length) continue;
            const style = getComputedStyle(element);
            const fontPx = parseFloat(style.fontSize);
            const lineHeightPx = style.lineHeight === 'normal' ? fontPx * 1.2 : parseFloat(style.lineHeight);
            const range = document.createRange();
            let box = {left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity};
            for (const node of ownNodes) {
                range.selectNodeContents(node);
                for (const rect of range.getClientRects()) {
                    const middle = (rect.top + rect.bottom) / 2;
                    box = {left: Math.min(box.left, rect.left), top: Math.min(box.top, middle - lineHeightPx / 2), right: Math.max(box.right, rect.right), bottom: Math.max(box.bottom, middle + lineHeightPx / 2)};
                }
            }
            texts.push({
                text: ownNodes.map(node => node.textContent).join(' ').trim(),
                role: (element.closest('[data-role]') || {dataset: {role: 'body'}}).dataset.role,
                rect: relative(box),
                fontPx,
                weight: Number(style.fontWeight),
                color: parseColor(style.color),
                letterSpacingPx: style.letterSpacing === 'normal' ? 0 : parseFloat(style.letterSpacing),
                lineHeightRatio: lineHeightPx / fontPx,
                fontStyle: style.fontStyle,
                family: style.fontFamily.split(',')[0].replace(/["']/g, '').trim()
            });
        }
        const images = Array.from(slide.querySelectorAll('img')).map(image => ({
            src: image.currentSrc || image.src,
            alt: image.getAttribute('alt') || '',
            decorative: image.classList.contains('logo'),
            loaded: image.complete && image.naturalWidth > 0,
            naturalWidth: image.naturalWidth,
            displayWidth: image.getBoundingClientRect().width
        }));
        const chartSizes = Array.from(slide.querySelectorAll('svg text')).map(text => {
            const svg = text.closest('svg');
            const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
            return parseFloat(getComputedStyle(text).fontSize) * scale;
        });
        const points = Array.from(slide.querySelectorAll('.points > li, .points .sub > li')).map(item =>
            Array.from(item.childNodes).filter(node => node.nodeType === 3).map(node => node.textContent).join(' ').trim());
        const body = slide.querySelector('.slide__body');
        const title = slide.querySelector('[data-role=title]');
        const notes = slide.querySelector('.slide__notes');
        const code = slide.querySelector('.code');
        slides.push({
            index: Number(slide.dataset.index),
            layout: slide.dataset.layout,
            title: title && slide.dataset.layout !== 'big-number' ? title.textContent.trim() : '',
            notes: notes ? notes.textContent : '',
            hasSource: Boolean(slide.querySelector('.source')),
            hasNextStep: Boolean(slide.querySelector('.contact, .qr')),
            points,
            codeLines: code ? code.textContent.split('\\n').length : 0,
            texts,
            images,
            qrs: Array.from(slide.querySelectorAll('[data-role=qr-code]')).map(element => ({url: element.dataset.url, rect: relative(element.getBoundingClientRect())})),
            smallestChartTextPx: chartSizes.length ? Math.min(...chartSizes) : 0,
            overflowing: overflows(slide, body, code)
        });
    }
    return {
        slides,
        fontsLoaded: Array.from(document.fonts).filter(face => face.status === 'loaded').map(face => face.family.replace(/["']/g, ''))
    };
}
"""

HIDE_TEXT_STYLE = ".slide *{color:transparent !important;-webkit-text-fill-color:transparent !important;text-shadow:none !important}"


def collect(page):
    deck = page.evaluate(COLLECT_SCRIPT)
    deck["info"] = deck_info(page)
    qr_pngs = []
    for index, slide in enumerate(deck["slides"]):
        codes = page.locator(".slide").nth(index).locator("[data-role=qr-code]")
        qr_pngs.append([codes.nth(position).screenshot() for position in range(codes.count())])
    page.add_style_tag(content=HIDE_TEXT_STYLE)
    backdrops = [page.locator(".slide").nth(index).screenshot() for index in range(len(deck["slides"]))]
    return deck, backdrops, qr_pngs


def decode_all(qr_pngs):
    results = []
    with tempfile.TemporaryDirectory() as folder:
        for slide_index, pngs in enumerate(qr_pngs):
            decoded = []
            for position, png in enumerate(pngs):
                path = Path(folder) / f"qr-{slide_index}-{position}.png"
                path.write_bytes(png)
                decoded.append(decode_image(path))
            results.append(decoded)
    return results


def print_report(findings, html_path):
    blockers = [item for item in findings if item["level"] == "BLOCKER"]
    warnings = [item for item in findings if item["level"] == "warn"]
    for item in blockers + warnings:
        print(f"{item['level']:<8}[{item['rule']}] {item['message']}")
    print(f"\n{'FAIL' if blockers else 'PASS'}: {len(blockers)} blockers, {len(warnings)} warnings ({html_path})")
    return bool(blockers)


def main():
    parser = argparse.ArgumentParser(description="check a built deck in a real browser")
    parser.add_argument("html")
    arguments = parser.parse_args()
    html_path = Path(arguments.html)

    deck, backdrop_pngs, qr_pngs = with_deck(html_path, collect)
    backdrops = [numpy.array(Image.open(io.BytesIO(png)).convert("RGB")) for png in backdrop_pngs]
    findings = run_all(deck, backdrops, decode_all(qr_pngs))

    report_path = html_path.parent / "check-report.json"
    report_path.write_text(json.dumps(findings, ensure_ascii=False, indent=2), encoding="utf-8")
    sys.exit(1 if print_report(findings, html_path) else 0)


if __name__ == "__main__":
    main()
