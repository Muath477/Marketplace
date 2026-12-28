(kind) => {
  const { textElements, ownText, isArabic } = window.pageTools;
  const LONG = {
    arabic: "عبدالرحمن بن عبدالعزيز المطيري من فرع الرياض الشمالي",
    latin: "Abdulrahman Abdulaziz from the northern Riyadh branch",
  };
  const UNBROKEN = "abdulrahman.almutairi.long.address@example-company.com.sa";

  function longer(text) {
    const words = isArabic(text) ? LONG.arabic : LONG.latin;
    const wanted = Math.max(12, Math.round(text.length * 2));
    const grown = `${text} ${words}`;
    return text.length < 40 ? grown.slice(0, wanted) : `${text} ${text}`;
  }

  function change(element, text) {
    const node = [...element.childNodes].find((one) => one.nodeType === Node.TEXT_NODE && one.textContent.trim());
    if (node) node.textContent = text;
  }

  const elements = textElements();
  if (kind === "long") elements.forEach((element) => change(element, longer(ownText(element))));
  if (kind === "unbroken") {
    const holders = elements.filter((element) => element.matches("td, li, h2, h3, h4, dd, p") && !element.closest("button, a, nav"));
    holders.filter((element) => ownText(element).length < 60).forEach((element) => change(element, UNBROKEN));
  }
  if (kind === "zoom") document.documentElement.style.fontSize = `${parseFloat(getComputedStyle(document.documentElement).fontSize) * 2}px`;
  return elements.length;
}
