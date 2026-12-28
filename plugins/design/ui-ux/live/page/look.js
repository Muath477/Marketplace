(surface) => {
  const { textElements, ownText, isShown, nameOf, controls } = window.pageTools;
  const found = [];
  const add = (rule, level, where, detail) => found.push({ rule, level, where, detail });
  const texts = textElements();
  const sizeOf = (element) => Math.round(parseFloat(getComputedStyle(element).fontSize));

  function weigh(values) {
    const weights = new Map();
    values.forEach(([value, weight]) => weights.set(value, (weights.get(value) ?? 0) + weight));
    return [...weights].sort((first, second) => second[1] - first[1]);
  }

  const sizes = weigh(texts.map((element) => [sizeOf(element), ownText(element).length]));
  const body = sizes[0]?.[0] ?? 16;
  const largest = Math.max(...texts.map(sizeOf), body);
  const firstFamily = (element) => getComputedStyle(element).fontFamily.split(",")[0].replace(/["']/g, "").trim();
  const families = weigh(texts.map((element) => [firstFamily(element), ownText(element).length]));
  const shapes = [...document.body.querySelectorAll("*")].filter(isShown);
  const radii = weigh(shapes.map((element) => [getComputedStyle(element).borderStartStartRadius, 1])).filter(([radius]) => radius !== "0px");

  function checkType() {
    const wanted = surface === "persuade" || surface === "experience" ? 2.5 : 1.4;
    if (largest / body < wanted && innerWidth > 1000) add("R3.2 flat sizes", "P1", "page", `largest text is ${(largest / body).toFixed(1)}x the body, wanted ${wanted}x`);
    const tiny = texts.filter((element) => sizeOf(element) < 12);
    if (tiny.length) add("R3 tiny text", "P1", tiny.slice(0, 3).map(nameOf).join(", "), `${tiny.length} places under 12px`);
    if (sizes.length > 9) add("R3.3 too many sizes", "P2", "page", `${sizes.length} text sizes`);
    if (families.length > 3) add("R3.3 too many fonts", "P2", "page", families.map(([name]) => name).join(", "));
    if (radii.length > 4) add("R2 too many corners", "P2", "page", radii.slice(0, 7).map(([radius]) => radius).join(", "));
  }

  function checkGradientText() {
    const painted = texts.filter((element) => getComputedStyle(element).backgroundClip === "text");
    if (painted.length) add("R1.1 gradient text", "P0", painted.slice(0, 3).map(nameOf).join(", "), "text filled with a gradient");
  }

  function cardRows() {
    return shapes.filter((element) => {
      const cards = [...element.children].filter(isShown);
      if (cards.length < 3 || cards.length > 4) return false;
      const boxes = cards.map((card) => card.getBoundingClientRect());
      const level = boxes.every((box) => Math.abs(box.top - boxes[0].top) < 3 && Math.abs(box.width - boxes[0].width) < 3);
      const framed = cards.every((card) => {
        const style = getComputedStyle(card);
        return style.borderTopWidth !== "0px" || style.boxShadow !== "none" || style.backgroundColor !== "rgba(0, 0, 0, 0)";
      });
      return level && framed && boxes[0].width > 180 && boxes[0].height > 100;
    });
  }

  function checkSameness() {
    const rows = cardRows();
    if (rows.length > 1) add("R2 repeated card rows", "P1", rows.slice(0, 3).map(nameOf).join(", "), `${rows.length} rows of equal cards`);
    const blocks = texts.filter((element) => ownText(element).length > 20 && !element.closest("button, a"));
    const centered = blocks.filter((element) => getComputedStyle(element).textAlign === "center");
    if (blocks.length > 6 && centered.length / blocks.length > 0.7) add("R2 all centered", "P1", "page", `${centered.length} of ${blocks.length} text blocks are centered`);
  }

  function checkMainAction() {
    const filled = controls().filter((element) => {
      const box = element.getBoundingClientRect();
      const color = getComputedStyle(element).backgroundColor;
      return box.top < innerHeight && box.height > 28 && !/, 0\)$/.test(color) && element.innerText?.trim();
    });
    const page = getComputedStyle(document.body).backgroundColor;
    const groups = Map.groupBy(filled.filter((element) => getComputedStyle(element).backgroundColor !== page), (element) => getComputedStyle(element).backgroundColor);
    const rivals = [...groups.values()].map((group) => new Set(group.map((element) => element.innerText.trim()))).find((labels) => labels.size > 1);
    if (rivals && surface !== "operate") add("R3.1 rival actions", "P1", [...rivals].slice(0, 4).join(" / "), "same strength in the first screen, so nothing leads");
  }

  checkType();
  checkGradientText();
  if (innerWidth > 1000) checkSameness();
  checkMainAction();
  const facts = {
    body_size: body, largest_size: largest, sizes: sizes.length, families: families.slice(0, 4).map(([name]) => name),
    corners: radii.slice(0, 5).map(([radius]) => radius), background: getComputedStyle(document.body).backgroundColor,
    sections: document.querySelectorAll("main > *, body > section").length, words_first_screen: texts.filter((element) => element.getBoundingClientRect().top < innerHeight).map(ownText).join(" ").split(/\s+/).length,
    videos: document.querySelectorAll("video").length, canvases: document.querySelectorAll("canvas").length,
  };
  return { found, facts };
}
