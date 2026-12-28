() => {
  const { textElements, nameOf } = window.pageTools;
  const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true });

  function channels(color) {
    paint.clearRect(0, 0, 1, 1);
    paint.fillStyle = color;
    paint.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = paint.getImageData(0, 0, 1, 1).data;
    return { color: [red, green, blue], alpha: alpha / 255 };
  }

  function over(top, alpha, bottom) {
    return top.map((value, index) => value * alpha + bottom[index] * (1 - alpha));
  }

  function groundOf(element) {
    const layers = [];
    for (let node = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== "none") return null;
      const layer = channels(style.backgroundColor);
      if (layer.alpha > 0) layers.push(layer);
      if (layer.alpha === 1) break;
    }
    const start = channels("Canvas").color;
    return layers.reverse().reduce((below, layer) => over(layer.color, layer.alpha, below), start);
  }

  function luminance(color) {
    const [red, green, blue] = color.map((value) => value / 255).map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  }

  function limitFor(style) {
    const size = parseFloat(style.fontSize);
    return size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
  }

  const weak = new Map();
  const byEye = [];
  for (const element of textElements()) {
    const style = getComputedStyle(element);
    const ground = groundOf(element);
    if (!ground || style.backgroundClip === "text") {
      byEye.push(element);
      continue;
    }
    const text = channels(style.color);
    const pair = [luminance(over(text.color, text.alpha, ground)), luminance(ground)].sort((first, second) => second - first);
    const ratio = (pair[0] + 0.05) / (pair[1] + 0.05);
    const limit = limitFor(style);
    if (ratio >= limit) continue;
    const key = `${ratio.toFixed(2)}:1, wanted ${limit}:1`;
    weak.set(key, { level: ratio < limit * 0.66 ? "P0" : "P1", places: [...(weak.get(key)?.places ?? []), nameOf(element)] });
  }

  const found = [...weak].map(([key, one]) => ({ rule: "R3.8 text contrast", level: one.level, where: one.places.slice(0, 3).join(", "), detail: `${key} (${one.places.length} places)` }));
  if (byEye.length) found.push({ rule: "contrast by eye", level: "P2", where: byEye.slice(0, 3).map(nameOf).join(", "), detail: `${byEye.length} texts sit on a picture or gradient, look at the screenshot` });
  return found;
}
