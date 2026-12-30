const root = document.documentElement;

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

function setUpLanguage() {
  const saved = readSetting("language");
  if (saved && saved !== root.lang) applyLanguage(saved);
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(root.lang === "ar" ? "en" : "ar");
  });
}

function setUpCopy() {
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

function setUpActiveSection() {
  const links = document.querySelectorAll(".jump a");
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.classList.toggle("active", link.dataset.section === entry.target.id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach((section) => watcher.observe(section));
}

function setUpSpotlight() {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (calm || !finePointer) return;
  window.addEventListener("pointermove", (event) => {
    root.style.setProperty("--x", `${event.clientX}px`);
    root.style.setProperty("--y", `${event.clientY}px`);
  });
}

setUpLanguage();
setUpCopy();
setUpActiveSection();
setUpSpotlight();
