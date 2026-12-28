import sys
from pathlib import Path

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print('playwright is missing. install it with: pip install --break-system-packages playwright')
    sys.exit(1)

MEASURE = r"""() => {
  const out = { figures: [], small: [], spaced: [], wide: null };
  for (const svg of document.querySelectorAll('svg')) {
    const vb = svg.viewBox.baseVal;
    const name = svg.getAttribute('aria-label') || svg.id || 'svg';
    const texts = Array.from(svg.querySelectorAll('text'));
    const boxes = [];
    for (const t of texts) {
      let b;
      try { b = t.getBBox(); } catch (e) { continue; }
      const label = (t.textContent || '').trim().slice(0, 24);
      if (vb && vb.width) {
        const outside =
          b.x < vb.x - 0.5 || b.y < vb.y - 0.5 ||
          b.x + b.width > vb.x + vb.width + 0.5 ||
          b.y + b.height > vb.y + vb.height + 0.5;
        if (outside) out.figures.push({ svg: name, kind: 'outside the viewBox', label });
      }
      boxes.push({ b, label });
      let holder = t.previousElementSibling;
      while (holder && holder.tagName !== 'rect') holder = holder.previousElementSibling;
      if (holder) {
        const r = holder.getBBox();
        const inside = b.x >= r.x - 0.5 && b.x + b.width <= r.x + r.width + 0.5;
        if (!inside && Math.abs((b.x + b.width / 2) - (r.x + r.width / 2)) < r.width)
          out.figures.push({ svg: name, kind: 'wider than its box', label });
      }
    }
    for (let i = 0; i < boxes.length; i += 1)
      for (let j = i + 1; j < boxes.length; j += 1) {
        const a = boxes[i].b, c = boxes[j].b;
        const ox = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x);
        const oy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
        if (ox > 1 && oy > 1)
          out.figures.push({ svg: name, kind: 'text over text', label: boxes[i].label + ' + ' + boxes[j].label });
      }
  }
  for (const el of document.querySelectorAll('body *')) {
    let own = '';
    for (const n of el.childNodes) if (n.nodeType === 3) own += n.nodeValue;
    own = own.trim();
    if (!own || !/[\u0600-\u06FF]/.test(own)) continue;
    const st = getComputedStyle(el);
    if (st.visibility === 'hidden' || st.opacity === '0') continue;
    const size = parseFloat(st.fontSize);
    if (size < 13) out.small.push({ text: own.slice(0, 24), size });
    const space = st.letterSpacing;
    if (space && space !== 'normal' && Math.abs(parseFloat(space)) > 0.01)
      out.spaced.push({ text: own.slice(0, 24), space });
  }
  const de = document.documentElement;
  if (de.scrollWidth > de.clientWidth + 1) out.wide = de.scrollWidth - de.clientWidth;
  const dead = [];
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const id = a.getAttribute('href').slice(1);
    if (id && !document.getElementById(id)) dead.push(a.getAttribute('href'));
  }
  out.dead = dead;
  return out;
}"""


def target(arg):
    if arg.startswith('http'):
        return arg
    path = Path(arg).resolve()
    if not path.exists():
        print('no such page: ' + str(path))
        sys.exit(1)
    return path.as_uri()


def run(url):
    problems = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=['--no-sandbox'])
        for width in (390, 1440):
            for scheme in ('light', 'dark'):
                page = browser.new_context(viewport={'width': width, 'height': 900},
                                           color_scheme=scheme).new_page()
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
                page.goto(url, wait_until='networkidle')
                page.wait_for_timeout(400)
                found = page.evaluate(MEASURE)
                where = str(width) + 'px ' + scheme
                for f in found['figures']:
                    problems.append(where + ' | figure "' + f['svg'] + '": ' + f['kind'] + ' — ' + f['label'])
                for s in found['small']:
                    problems.append(where + ' | arabic at ' + str(round(s['size'], 1)) + 'px: ' + s['text'])
                for s in found['spaced']:
                    problems.append(where + ' | letter spacing on arabic (' + s['space'] + '): ' + s['text'])
                if found['wide']:
                    problems.append(where + ' | page scrolls sideways by ' + str(found['wide']) + 'px')
                for d in found['dead']:
                    problems.append(where + ' | link goes nowhere: ' + d)
                for e in errors:
                    problems.append(where + ' | console: ' + e[:120])
                page.context.close()
        browser.close()
    return problems


def main():
    if len(sys.argv) < 2:
        print('usage: check_page.py <file-or-url>')
        sys.exit(1)
    found = sorted(set(run(target(sys.argv[1]))))
    if not found:
        print('clean: figures, arabic sizes, reflow, links and console all passed at 390 and 1440, light and dark.')
        return 0
    print(str(len(found)) + ' to fix:')
    for line in found:
        print('  ' + line)
    return 1


if __name__ == '__main__':
    sys.exit(main())
