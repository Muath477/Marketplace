import argparse
import io
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy
from PIL import Image

from poster_page import poster_box, with_page
from poster_qr import decode_image
from poster_rules import run_all

COLLECT_SCRIPT = """
async () => {
    const poster = document.querySelector('.poster');
    const origin = poster.getBoundingClientRect();
    const relative = rect => ({left: rect.left - origin.left, top: rect.top - origin.top, right: rect.right - origin.left, bottom: rect.bottom - origin.top});
    const parseColor = value => (value.match(/[\\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);

    const texts = [];
    for (const element of poster.querySelectorAll('*')) {
        if (element.closest('svg')) continue;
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
                const top = middle - lineHeightPx / 2;
                const bottom = middle + lineHeightPx / 2;
                box = {left: Math.min(box.left, rect.left), top: Math.min(box.top, top), right: Math.max(box.right, rect.right), bottom: Math.max(box.bottom, bottom)};
            }
        }
        const inline = style.display.startsWith('inline');
        const elementRect = element.getBoundingClientRect();
        if (!inline) {
            box.top = elementRect.top + parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth);
            box.bottom = elementRect.bottom - parseFloat(style.paddingBottom) - parseFloat(style.borderBottomWidth);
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
            family: style.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
            insideQr: Boolean(element.closest('.qr__code'))
        });
    }

    const loadSize = source => new Promise(resolve => {
        const image = new Image();
        image.onload = () => resolve({width: image.naturalWidth, height: image.naturalHeight});
        image.onerror = () => resolve({width: 0, height: 0});
        image.src = source;
    });

    const images = [];
    for (const image of poster.querySelectorAll('img')) {
        images.push({
            src: image.currentSrc || image.src,
            naturalWidth: image.naturalWidth,
            naturalHeight: image.naturalHeight,
            rect: relative(image.getBoundingClientRect()),
            isSvg: /\\.svg(\\?|$)/i.test(image.src),
            isLogo: Boolean(image.closest('[data-role=logo]'))
        });
    }
    for (const element of poster.querySelectorAll('*')) {
        const match = getComputedStyle(element).backgroundImage.match(/url\\(["']?([^"')]+)["']?\\)/);
        if (!match) continue;
        const size = await loadSize(match[1]);
        images.push({
            src: match[1],
            naturalWidth: size.width,
            naturalHeight: size.height,
            rect: relative(element.getBoundingClientRect()),
            isSvg: /\\.svg(\\?|$)/i.test(match[1]),
            isLogo: false
        });
    }

    const qrs = Array.from(poster.querySelectorAll('[data-role=qr-code]')).map(element => ({
        url: element.dataset.url,
        rect: relative(element.getBoundingClientRect())
    }));
    const background = poster.querySelector('[data-role=bg]');
    const safeArea = poster.querySelector('.poster__safe');

    return {
        texts,
        images,
        qrs,
        backgroundRect: background ? relative(background.getBoundingClientRect()) : null,
        fontsLoaded: Array.from(document.fonts).filter(face => face.status === 'loaded').map(face => face.family.replace(/["']/g, '')),
        safeAreaOverflow: safeArea.scrollHeight > safeArea.clientHeight + 1 || safeArea.scrollWidth > safeArea.clientWidth + 1,
        docDir: document.documentElement.dir
    };
}
"""

HIDE_TEXT_STYLE = ".poster *{color:transparent !important;-webkit-text-fill-color:transparent !important;text-shadow:none !important}"


def clip_of(rect):
    return {"x": rect["left"], "y": rect["top"], "width": rect["right"] - rect["left"], "height": rect["bottom"] - rect["top"]}


def inside_poster(rect, poster):
    return rect["left"] >= 0 and rect["top"] >= 0 and rect["right"] <= poster["width"] and rect["bottom"] <= poster["height"]


def qr_screenshot(page, qr, poster):
    if not inside_poster(qr["rect"], poster):
        return None
    return page.screenshot(clip=clip_of(qr["rect"]), full_page=True)


def collect(page):
    data = page.evaluate(COLLECT_SCRIPT)
    data["poster"] = poster_box(page)
    qr_pngs = [qr_screenshot(page, qr, data["poster"]) for qr in data["qrs"]]
    page.add_style_tag(content=HIDE_TEXT_STYLE)
    poster = data["poster"]
    whole = {"left": 0, "top": 0, "right": poster["width"], "bottom": poster["height"]}
    backdrop_png = page.screenshot(clip=clip_of(whole), full_page=True)
    return data, backdrop_png, qr_pngs


def decode_qr_pngs(qr_pngs):
    decoded = []
    with tempfile.TemporaryDirectory() as folder:
        for index, png in enumerate(qr_pngs):
            if png is None:
                decoded.append("")
                continue
            path = Path(folder) / f"qr-{index}.png"
            path.write_bytes(png)
            decoded.append(decode_image(path))
    return decoded


def print_report(findings, html_path):
    blockers = [item for item in findings if item["level"] == "BLOCKER"]
    warnings = [item for item in findings if item["level"] == "warn"]
    for item in blockers + warnings:
        print(f"{item['level']:<8}[{item['rule']}] {item['message']}")
    verdict = "FAIL" if blockers else "PASS"
    print(f"\n{verdict}: {len(blockers)} blockers, {len(warnings)} warnings ({html_path})")
    return bool(blockers)


def main():
    parser = argparse.ArgumentParser(description="check a built poster in a real browser")
    parser.add_argument("html")
    arguments = parser.parse_args()
    html_path = Path(arguments.html)

    data, backdrop_png, qr_pngs = with_page(html_path, collect)
    backdrop = numpy.array(Image.open(io.BytesIO(backdrop_png)).convert("RGB"))
    findings = run_all(data, backdrop, decode_qr_pngs(qr_pngs))

    report_path = html_path.parent / "check-report.json"
    report_path.write_text(json.dumps(findings, ensure_ascii=False, indent=2), encoding="utf-8")
    failed = print_report(findings, html_path)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
