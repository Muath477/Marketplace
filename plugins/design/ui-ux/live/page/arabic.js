() => {
  const { textElements, ownText, isArabic, nameOf, lineCount, isShown } = window.pageTools;
  const found = [];
  const add = (rule, level, elements, detail) => {
    if (elements.length) found.push({ rule, level, where: elements.slice(0, 3).map(nameOf).join(", "), detail: `${elements.length} places: ${detail}` });
  };
  const arabic = textElements().filter((element) => isArabic(ownText(element)));
  const latin = textElements().filter((element) => /[a-z]/i.test(ownText(element)) && !isArabic(ownText(element)));
  if (!arabic.length) return found;

  const styleOf = (element) => getComputedStyle(element);
  const lineRatio = (element) => parseFloat(styleOf(element).lineHeight) / parseFloat(styleOf(element).fontSize);
  const isHeading = (element) => element.closest("h1, h2, h3") !== null || parseFloat(styleOf(element).fontSize) >= 28;
  const manyLines = arabic.filter((element) => lineCount(element) > 1);

  if (arabic.length > latin.length) {
    const wrongWay = arabic.filter((element) => styleOf(element).direction !== "rtl").length;
    const noLanguage = arabic.filter((element) => !element.closest("[lang]")?.lang.startsWith("ar")).length;
    if (wrongWay > arabic.length / 2) found.push({ rule: "R4 page direction", level: "P0", where: "html", detail: "an Arabic page is laid out left to right" });
    if (noLanguage > arabic.length / 2) found.push({ rule: "R4 page language", level: "P1", where: "html", detail: "the Arabic text is not marked with lang ar, so it is read aloud wrongly" });
  }

  add("R1.9 spaced Arabic", "P0", arabic.filter((element) => !["normal", "0px"].includes(styleOf(element).letterSpacing)), "letter-spacing breaks joined letters");
  add("R1.9 slanted Arabic", "P0", arabic.filter((element) => styleOf(element).fontStyle !== "normal"), "Arabic has no italic");
  add("R4.2 tight body lines", "P1", manyLines.filter((element) => !isHeading(element) && lineRatio(element) < 1.6), "line height under 1.6");
  add("R4.2 tight heading lines", "P1", manyLines.filter((element) => isHeading(element) && lineRatio(element) < 1.2), "line height under 1.2");
  add("R4.2 small Arabic", "P1", arabic.filter((element) => parseFloat(styleOf(element).fontSize) < 13), "smaller than 13px");
  add("R4.7 justified Arabic", "P2", manyLines.filter((element) => styleOf(element).textAlign === "justify"), "justified lines leave holes");
  add("R4.1 pushed left", "P1", manyLines.filter((element) => styleOf(element).textAlign === "left"), "Arabic lines aligned to the left");

  const wrongArrows = [...document.querySelectorAll("a, button")].filter((element) => {
    return isShown(element) && isArabic(element.innerText) && /[→⟶➜›»]\s*$/.test(element.innerText.trim());
  });
  add("R1.10 arrow direction", "P1", wrongArrows, "forward points left in Arabic");

  const flipped = (icon) => /matrix\(-1|rotate|scaleX\(-1/.test(styleOf(icon).transform) || styleOf(icon).scale.startsWith("-1");
  const icons = [...document.querySelectorAll("svg")].filter((icon) => {
    return /(chevron|arrow)[-_]?right/i.test(icon.getAttribute("class") ?? "") && isShown(icon) && !flipped(icon);
  });
  add("R1.10 icon not mirrored", "P1", styleOf(document.body).direction === "rtl" ? icons : [], "a right arrow kept its direction");

  const words = document.body.innerText;
  if (/[٠-٩]/.test(words) && /[0-9]/.test(words)) {
    found.push({ rule: "R4.5 two number styles", level: "P2", where: "page", detail: "Arabic and Western digits together" });
  }
  return found;
}
