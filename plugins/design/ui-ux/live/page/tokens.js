() => {
  const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const probe = document.body.appendChild(document.createElement("i"));

  function names() {
    const rules = [...document.styleSheets].flatMap((sheet) => [...sheet.cssRules]);
    const inner = rules.flatMap((rule) => (rule.cssRules ? [rule, ...rule.cssRules] : [rule]));
    return [...new Set(inner.flatMap((rule) => [...(rule.style ?? [])]).filter((name) => name.startsWith("--")))];
  }

  function channels(name) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    if (!CSS.supports("color", value)) return null;
    probe.style.color = `var(${name})`;
    paint.clearRect(0, 0, 1, 1);
    paint.fillStyle = getComputedStyle(probe).color;
    paint.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = paint.getImageData(0, 0, 1, 1).data;
    return alpha === 255 ? [red, green, blue] : null;
  }

  const colors = {};
  names().forEach((name) => {
    const found = channels(name);
    if (found) colors[name] = found;
  });
  return colors;
}
