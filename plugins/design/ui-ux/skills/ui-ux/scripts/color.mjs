const LIGHT_ROW = [0.2126, 0.7152, 0.0722];

function straighten(part) {
  return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
}

function fromHex(text) {
  const short = text.replace("#", "");
  const full = short.length === 3 ? [...short].map((letter) => letter + letter).join("") : short;
  return [0, 2, 4].map((start) => straighten(parseInt(full.slice(start, start + 2), 16) / 255));
}

function numbersIn(text) {
  return [...text.matchAll(/(-?[\d.]+)(%?)/g)].map(([, number, percent]) => ({ value: Number(number), percent: Boolean(percent) }));
}

function fromRgb(text) {
  return numbersIn(text).slice(0, 3).map(({ value, percent }) => straighten(value / (percent ? 100 : 255)));
}

function fromOklch(text) {
  const [light, chroma, hue] = numbersIn(text.replace(/oklch/i, ""));
  const level = light.percent ? light.value / 100 : light.value;
  const strength = chroma.percent ? (chroma.value / 100) * 0.4 : chroma.value;
  const angle = ((hue?.value ?? 0) * Math.PI) / 180;
  const [a, b] = [strength * Math.cos(angle), strength * Math.sin(angle)];
  const long = (level + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const medium = (level - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const small = (level - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * small,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * small,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * small,
  ].map((part) => Math.min(1, Math.max(0, part)));
}

function luminance(color) {
  const text = String(color).trim();
  let parts;
  if (/^#?([\da-f]{3}|[\da-f]{6})$/i.test(text)) parts = fromHex(text);
  else if (/^rgb\(/i.test(text)) parts = fromRgb(text);
  else if (/^oklch\([^/]+\)$/i.test(text)) parts = fromOklch(text);
  else throw new Error(`${text} is not a solid hex, rgb() or oklch() color`);
  return parts.reduce((total, part, index) => total + part * LIGHT_ROW[index], 0);
}

export function checkPair({ name, fg, bg, is_large_text = false }) {
  const [light, dark] = [luminance(fg), luminance(bg)].sort((first, second) => second - first);
  const ratio = (light + 0.05) / (dark + 0.05);
  return {
    name: name || `${fg} on ${bg}`, fg, bg, ratio: Number(ratio.toFixed(2)),
    pass_aa: ratio >= (is_large_text ? 3 : 4.5), pass_aaa: ratio >= (is_large_text ? 4.5 : 7),
  };
}
