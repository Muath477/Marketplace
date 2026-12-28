() => {
  const { controls, nameOf, isShown, CONTROLS } = window.pageTools;
  const looks = ["outline", "boxShadow", "borderColor", "backgroundColor", "color", "textDecoration", "transform", "opacity"];

  function look(element) {
    const parts = [element, element.parentElement, element.nextElementSibling].filter(Boolean);
    const own = parts.map((part) => looks.map((name) => getComputedStyle(part)[name]).join("|"));
    const edges = ["::before", "::after"].map((edge) => looks.map((name) => getComputedStyle(element, edge)[name]).join("|"));
    return [...own, ...edges].join("~");
  }

  const resting = new Map(controls().map((element) => [element, look(element)]));

  function readFocus() {
    const element = document.activeElement;
    if (!element || element === document.body) return null;
    const box = element.getBoundingClientRect();
    const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    const inScreen = box.bottom > 0 && box.top < innerHeight;
    const covered = inScreen && top && !element.contains(top) && !top.contains(element) && !top.closest("label")?.contains(element);
    const seen = resting.has(element) ? resting.get(element) !== look(element) : true;
    const known = [...resting.keys()].indexOf(element);
    return { name: nameOf(element), known, seen, covered: Boolean(covered), cover: covered ? nameOf(top) : "" };
  }

  function mouseOnly() {
    const looksPressable = [...document.body.querySelectorAll("*")].filter((element) => {
      const parent = element.parentElement;
      const starts = getComputedStyle(element).cursor === "pointer" && getComputedStyle(parent).cursor !== "pointer";
      return starts && isShown(element) && !element.closest(`${CONTROLS}, label`) && !element.querySelector(CONTROLS);
    });
    return looksPressable.map(nameOf);
  }

  window.focusTools = { readFocus, mouseOnly, look, count: resting.size };
  return { count: resting.size, mouseOnly: mouseOnly() };
}
