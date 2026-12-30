const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const HOLD_MS = 1100;

function readLayers() {
  try {
    return JSON.parse(localStorage.getItem("layers-off") || "[]");
  } catch {
    return [];
  }
}

function setLayer(name, on) {
  document.body.classList.toggle(`off-${name}`, !on);
  document.querySelectorAll(`[data-layer="${name}"]`).forEach((button) => button.setAttribute("aria-pressed", String(on)));
}

function setUpLayers() {
  const off = new Set(readLayers());
  off.forEach((name) => setLayer(name, false));
  document.querySelectorAll(".layer-toggle").forEach((button) => {
    const solo = `solo-${button.dataset.layer}`;
    button.addEventListener("pointerenter", () => document.body.classList.add(solo));
    button.addEventListener("pointerleave", () => document.body.classList.remove(solo));
    button.addEventListener("click", () => {
      const name = button.dataset.layer;
      const on = button.getAttribute("aria-pressed") !== "true";
      setLayer(name, on);
      if (on) off.delete(name);
      else off.add(name);
      try { localStorage.setItem("layers-off", JSON.stringify([...off])); } catch { return; }
    });
  });
}

function setUpDiagrams() {
  const figures = document.querySelectorAll(".diagram");
  if (motionOff) {
    figures.forEach((figure) => figure.classList.add("drawn", "live"));
    return;
  }
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("drawn");
      setTimeout(() => entry.target.classList.add("live"), 950);
      watcher.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  figures.forEach((figure) => watcher.observe(figure));
}

function setUpXray() {
  document.querySelectorAll(".xray").forEach((xray) => {
    const range = xray.querySelector(".xray-range");
    const move = () => xray.style.setProperty("--x", `${range.value}%`);
    range.addEventListener("input", move);
    move();
  });
}

function finishGate(figure, result) {
  figure.classList.remove("approved", "refused");
  figure.classList.add(result);
}

function holdButton(button, figure) {
  let started = 0;
  let frame = 0;
  const step = (time) => {
    const progress = Math.min((time - started) / HOLD_MS, 1);
    button.style.setProperty("--p", progress);
    if (progress < 1) frame = requestAnimationFrame(step);
    else finishGate(figure, "approved");
  };
  const start = (event) => {
    if (event.type === "keydown" && (event.repeat || !["Enter", " "].includes(event.key))) return;
    event.preventDefault();
    started = performance.now();
    frame = requestAnimationFrame(step);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    if (!figure.classList.contains("approved")) button.style.setProperty("--p", 0);
  };
  ["pointerdown", "keydown"].forEach((name) => button.addEventListener(name, start));
  ["pointerup", "pointerleave", "pointercancel", "keyup"].forEach((name) => button.addEventListener(name, stop));
}

function setUpGates() {
  document.querySelectorAll(".gate-panel").forEach((panel) => {
    const figure = panel.previousElementSibling;
    holdButton(panel.querySelector(".hold"), figure);
    panel.querySelector(".refuse").addEventListener("click", () => finishGate(figure, "refused"));
  });
}

function setUpCoords() {
  const hero = document.querySelector(".hero");
  const readout = hero && hero.querySelector(".coords");
  if (!readout || motionOff || !window.matchMedia("(pointer: fine)").matches) return;
  hero.addEventListener("pointermove", (event) => {
    const box = hero.getBoundingClientRect();
    const x = String(Math.round(event.clientX - box.left)).padStart(3, "0");
    const y = String(Math.round(event.clientY - box.top)).padStart(3, "0");
    readout.textContent = `x ${x} · y ${y}`;
  });
}

setUpLayers();
setUpDiagrams();
setUpXray();
setUpGates();
setUpCoords();
