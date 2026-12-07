const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const storedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.querySelector(".theme-toggle-label").textContent = `${isDark ? "Light" : "Dark"} mode`;
  themeMeta.setAttribute("content", isDark ? "#151916" : "#f5f4ef");
}

applyTheme(storedTheme === "light" || storedTheme === "dark" ? storedTheme : preferredTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const projectsToggle = document.querySelector("#projects-toggle");
const extraProjects = document.querySelectorAll(".project-card-extra");
const visibleProjectCount = document.querySelector("#projects-visible-count");
const initialProjectCount = document.querySelectorAll(".project-card:not(.project-card-extra)").length;

if (projectsToggle && extraProjects.length > 0) {
  projectsToggle.addEventListener("click", () => {
    const isExpanded = projectsToggle.getAttribute("aria-expanded") === "true";
    const nextExpanded = !isExpanded;

    extraProjects.forEach((card) => {
      card.hidden = !nextExpanded;
    });

    projectsToggle.setAttribute("aria-expanded", String(nextExpanded));
    projectsToggle.querySelector(".projects-toggle-label").textContent = nextExpanded
      ? "Show fewer projects"
      : "Show more projects";
    projectsToggle.querySelector(".projects-toggle-arrow").textContent = nextExpanded ? "↑" : "↓";

    if (visibleProjectCount) {
      visibleProjectCount.textContent = String(
        nextExpanded ? initialProjectCount + extraProjects.length : initialProjectCount
      );
    }
  });
}
