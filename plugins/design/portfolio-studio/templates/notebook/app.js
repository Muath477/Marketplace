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
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(root.lang === "ar" ? "en" : "ar");
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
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

function setUpVideos() {
  const videos = document.querySelectorAll("video");
  if (calm) {
    videos.forEach((video) => { video.controls = true; });
    return;
  }
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    });
  }, { threshold: 0.35 });
  videos.forEach((video) => watcher.observe(video));
}

function setUpReveal() {
  if (calm) return;
  const items = document.querySelectorAll(".work, .short, .column > section, .shot, .decisions li");
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("shown");
      watcher.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((item) => {
    item.classList.add("reveal");
    watcher.observe(item);
  });
}

setUpToggles();
setUpCopy();
setUpVideos();
setUpReveal();
