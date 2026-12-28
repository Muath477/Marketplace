() => {
  const { textElements, controls, isFloating, hasBack, nameOf, isShown, ownText } = window.pageTools;
  const found = [];
  const add = (rule, level, where, detail) => found.push({ rule, level, where, detail });
  const width = document.documentElement.clientWidth;

  function clipper(element) {
    for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
      if (getComputedStyle(node).overflowX !== "visible") return node;
    }
    return null;
  }

  function checkWidth() {
    const page = document.scrollingElement;
    const extra = page.scrollWidth - page.clientWidth;
    const outside = [...document.body.querySelectorAll("*")].filter((element) => {
      const box = element.getBoundingClientRect();
      return isShown(element) && !clipper(element) && (box.right > width + 1 || box.left < -1);
    });
    const deepest = outside.filter((element) => !outside.some((other) => other !== element && element.contains(other)));
    if (extra > 1) add("wide-page", "P0", deepest.slice(0, 3).map(nameOf).join(", ") || "page", `${extra}px wider than the screen`);
    const cut = deepest.filter((element) => extra <= 1 && ownText(element) && !isFloating(element));
    if (cut.length) add("cut-at-edge", "P0", cut.slice(0, 3).map(nameOf).join(", "), `${cut.length} texts run off the screen and cannot be scrolled to`);
  }

  function checkClipped() {
    for (const element of textElements()) {
      const style = getComputedStyle(element);
      const hides = ["hidden", "clip"].includes(style.overflowX) || ["hidden", "clip"].includes(style.overflowY);
      if (!hides || element.title || style.webkitLineClamp !== "none") continue;
      const wide = element.scrollWidth > element.clientWidth + 1;
      const tall = element.scrollHeight > element.clientHeight + 4;
      if (wide || tall) add("clipped-text", "P1", nameOf(element), "part of the text is hidden and there is no way to read it");
    }
  }

  function shared(first, second) {
    const wide = Math.min(first.right, second.right) - Math.max(first.left, second.left);
    const tall = Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top);
    const smaller = Math.min(first.width * first.height, second.width * second.height);
    return wide > 0 && tall > 0 ? (wide * tall) / smaller : 0;
  }

  function textBoxes(element) {
    const nodes = [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    return nodes.flatMap((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return [...range.getClientRects()].filter((box) => box.width > 2);
    });
  }

  function checkOverlap(elements, boxesOf, rule, level, limit) {
    const placed = elements.filter((element) => !isFloating(element) && !hasBack(element)).map((element) => [element, boxesOf(element)]);
    const pairs = [];
    placed.forEach(([element, boxes], index) => {
      for (const [other, otherBoxes] of placed.slice(index + 1)) {
        if (element.contains(other) || other.contains(element)) continue;
        if (boxes.some((box) => otherBoxes.some((otherBox) => shared(box, otherBox) > limit))) pairs.push(`${nameOf(element)} + ${nameOf(other)}`);
      }
    });
    if (pairs.length) add(rule, level, pairs.slice(0, 3).join(" ; "), `${pairs.length} pairs sit on top of each other`);
  }

  function checkTouch() {
    if (width > 800) return;
    const inSentence = (element) => element.closest("p, li") && getComputedStyle(element).display === "inline";
    const small = controls().filter((element) => {
      const box = (element.closest("label") ?? element).getBoundingClientRect();
      return !inSentence(element) && box.height < 44 && box.width > 0;
    });
    const examples = small.slice(0, 3).map(nameOf).join(", ");
    if (small.length) add("small-touch", "P2", examples, `${small.length} controls are shorter than 44px on a phone`);
  }

  function checkPictures() {
    const broken = [...document.images].filter((image) => image.complete && !image.naturalWidth && isShown(image));
    broken.forEach((image) => add("broken-picture", "P1", image.getAttribute("src")?.slice(0, 80) ?? "img", "the picture did not load"));
  }

  checkWidth();
  checkClipped();
  checkOverlap(controls(), (element) => [...element.getClientRects()], "controls-overlap", "P0", 0.25);
  checkOverlap(textElements(), textBoxes, "text-overlap", "P1", 0.35);
  checkTouch();
  checkPictures();
  return found;
}
