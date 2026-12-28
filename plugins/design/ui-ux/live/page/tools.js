window.pageTools = (() => {
  const ARABIC = /[\u0600-\u06FF]/g;
  const CONTROLS = "a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=tab], [role=menuitem], [tabindex]:not([tabindex='-1'])";

  function isShown(element) {
    const box = element.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) return false;
    return element.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  }

  function ownText(element) {
    const parts = [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE);
    return parts.map((node) => node.textContent).join(" ").replace(/\s+/g, " ").trim();
  }

  function textElements() {
    const skipped = "script, style, noscript, template, svg *, option";
    return [...document.body.querySelectorAll("*")].filter(
      (element) => !element.matches(skipped) && ownText(element) && isShown(element),
    );
  }

  function controls() {
    return [...document.querySelectorAll(CONTROLS)].filter(isShown);
  }

  function isArabic(text) {
    const letters = (text.match(/\p{L}/gu) ?? []).length;
    return letters > 0 && (text.match(ARABIC) ?? []).length / letters > 0.5;
  }

  function isFloating(element) {
    for (let node = element; node && node !== document.body; node = node.parentElement) {
      if (["fixed", "sticky"].includes(getComputedStyle(node).position)) return true;
    }
    return false;
  }

  function hasBack(element) {
    for (let node = element; node && node !== document.body; node = node.parentElement) {
      if (getComputedStyle(node).backfaceVisibility === "hidden") return true;
    }
    return false;
  }

  function nameOf(element) {
    const tag = element.tagName.toLowerCase();
    const label = element.id ? `#${element.id}` : [...element.classList].slice(0, 2).map((name) => `.${name}`).join("");
    const words = (element.innerText || element.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();
    return words ? `${tag}${label} "${words.slice(0, 40)}"` : `${tag}${label}`;
  }

  function lineCount(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const tops = [...range.getClientRects()].filter((box) => box.width > 1).map((box) => Math.round(box.top));
    return new Set(tops).size;
  }

  return { isShown, ownText, textElements, controls, isArabic, isFloating, hasBack, nameOf, lineCount, CONTROLS };
})();
