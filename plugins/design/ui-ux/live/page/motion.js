() => {
  const { ownText, nameOf } = window.pageTools;

  function seenLevel(element) {
    let level = 1;
    for (let node = element; node; node = node.parentElement) level *= Number(getComputedStyle(node).opacity);
    return level;
  }

  function hiddenText() {
    return [...document.body.querySelectorAll("h1, h2, h3, h4, p, li, button, a, td, blockquote")].filter((element) => {
      const box = element.getBoundingClientRect();
      const inFlow = !element.closest("[aria-hidden=true], dialog, [popover], [role=menu], [role=tooltip], [inert]");
      const placed = getComputedStyle(element).position !== "absolute";
      return inFlow && placed && box.width > 2 && box.height > 2 && element.innerText?.trim() && seenLevel(element) < 0.1;
    }).map(nameOf);
  }

  function running() {
    return document.getAnimations().filter((animation) => animation.playState === "running").map((animation) => {
      const timing = animation.effect.getComputedTiming();
      const frames = animation.effect.getKeyframes();
      const moved = [...new Set(frames.flatMap((frame) => Object.keys(frame)))].filter((name) => !["offset", "computedOffset", "easing", "composite"].includes(name));
      return { name: nameOf(animation.effect.target), endless: timing.iterations === Infinity, duration: timing.duration, moved };
    });
  }

  function transitions() {
    return [...document.body.querySelectorAll("*")].map((element) => {
      const style = getComputedStyle(element);
      const longest = Math.max(...style.transitionDuration.split(",").map(parseFloat));
      return { name: nameOf(element), everything: style.transitionProperty === "all" && longest > 0, longest };
    }).filter((one) => one.longest > 0);
  }

  function entrances() {
    const names = [...document.body.querySelectorAll("*")].map((element) => getComputedStyle(element).animationName).filter((name) => name !== "none");
    const counts = {};
    names.forEach((name) => (counts[name] = (counts[name] ?? 0) + 1));
    return counts;
  }

  return { hidden: hiddenText(), running: running(), transitions: transitions(), entrances: entrances() };
}
