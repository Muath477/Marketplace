const root = document.documentElement;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  const toggle = document.getElementById("lang-toggle");
  toggle.textContent = language === "ar" ? "EN" : "عربي";
  toggle.lang = language === "ar" ? "en" : "ar";
  saveSetting("language", language);
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  saveSetting("theme", theme);
}

function setUpToggles() {
  const language = readSetting("language");
  if (language && language !== root.lang) applyLanguage(language);
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(readSetting("theme") || (dark ? "dark" : "light"));
  document.getElementById("lang-toggle").addEventListener("click", () => applyLanguage(root.lang === "ar" ? "en" : "ar"));
  document.getElementById("theme-toggle").addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
}

function setUpCopy() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.classList.add("done");
        setTimeout(() => button.classList.remove("done"), 1500);
      } catch {
        window.location.href = `mailto:${button.dataset.copy}`;
      }
    });
  });
}

function watch(elements, onEnter, options) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => onEnter(entry.target, entry.isIntersecting));
  }, options);
  elements.forEach((element) => watcher.observe(element));
}

function setUpVideos() {
  const videos = document.querySelectorAll("video");
  if (calm) {
    videos.forEach((video) => { video.controls = !video.closest(".xray"); });
    return;
  }
  watch(videos, (video, visible) => {
    if (visible) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.3 });
}

function setUpSheetNav() {
  const links = document.querySelectorAll(".sheets a");
  watch(document.querySelectorAll(".sheet[id]"), (sheet, visible) => {
    if (!visible) return;
    links.forEach((link) => link.classList.toggle("active", link.dataset.section === sheet.id));
  }, { rootMargin: "-45% 0px -50% 0px" });
}

function setUpClock() {
  const clocks = document.querySelectorAll("time[data-zone]");
  const tick = () => clocks.forEach((clock) => {
    clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: clock.dataset.zone }).format(new Date());
  });
  tick();
  setInterval(tick, 30000);
}

function setUpReveal() {
  if (calm) return;
  const items = document.querySelectorAll(".feature, .short, .line, .case > section, .shot, .decisions li");
  items.forEach((item) => item.classList.add("reveal"));
  watch(items, (item, visible) => { if (visible) item.classList.add("shown"); }, { rootMargin: "0px 0px -8% 0px" });
}

setUpToggles();
setUpCopy();
setUpVideos();
setUpSheetNav();
setUpClock();
setUpReveal();
