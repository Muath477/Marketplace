const root = document.documentElement;
root.classList.add("js");

function readSetting(name) {
  try {
    return localStorage.getItem(name);
  } catch {
    return null;
  }
}

function saveSetting(name, value) {
  try {
    localStorage.setItem(name, value);
  } catch {
    return;
  }
}

function applyLanguage(language) {
  root.lang = language;
  root.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.getElementById("lang-toggle").textContent = language === "ar" ? "EN" : "عربي";
  saveSetting("language", language);
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  saveSetting("theme", theme);
}

function setUpToggles() {
  const savedLanguage = readSetting("language");
  const savedTheme = readSetting("theme");
  if (savedLanguage && savedLanguage !== root.lang) applyLanguage(savedLanguage);
  if (savedTheme) applyTheme(savedTheme);
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(root.lang === "ar" ? "en" : "ar");
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}

function setUpCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = root.lang === "ar" ? "انتسخ" : "Copied";
        setTimeout(() => { button.textContent = button.dataset[root.lang]; }, 1500);
      } catch {
        window.location.href = `mailto:${button.dataset.copy}`;
      }
    });
  });
}

function setUpReveal() {
  const sections = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("shown"));
    return;
  }
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("shown");
        watcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  sections.forEach((section) => watcher.observe(section));
}

function makeStars(canvas) {
  const count = Math.round((canvas.width * canvas.height) / 9000);
  return Array.from({ length: count }, () => ({
    x: Math.floor(Math.random() * canvas.width),
    y: Math.floor(Math.random() * canvas.height),
    size: Math.random() > 0.85 ? 4 : 2,
    phase: Math.random() * Math.PI * 2,
  }));
}

function drawStars(canvas, stars, time) {
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = getComputedStyle(root).getPropertyValue("--ink");
  stars.forEach((star) => {
    context.globalAlpha = 0.15 + 0.35 * (1 + Math.sin(time / 900 + star.phase)) / 2;
    context.fillRect(star.x, star.y, star.size, star.size);
  });
}

function setUpStars() {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = makeStars(canvas);
    drawStars(canvas, stars, 0);
  };
  resize();
  window.addEventListener("resize", resize);
  if (still) return;
  setInterval(() => drawStars(canvas, stars, performance.now()), 120);
}

setUpToggles();
setUpCopyButtons();
setUpReveal();
setUpStars();
