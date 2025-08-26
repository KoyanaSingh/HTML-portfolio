// main.js — improved (merge into your file)
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  // Theme handling (respect saved + system)
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.add("dark");
  }
  const updateThemeButton = () => {
    themeToggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-pressed", body.classList.contains("dark"));
  };
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
    updateThemeButton();
  });

  // Scroll reveal
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Mobile nav (insert hamburger)
  const navLinks = document.querySelector(".nav-links");
  const navbar = document.querySelector(".navbar");
  if (navLinks && navbar) {
    const menuToggle = document.createElement("button");
    menuToggle.innerHTML = "☰";
    menuToggle.className = "menu-toggle";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    // Insert before themeToggle
    navbar.insertBefore(menuToggle, themeToggle);

    const closeMenu = () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    };
    const openMenu = () => {
      navLinks.classList.add("active");
      menuToggle.setAttribute("aria-expanded", "true");
    };

    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
    });

    // Close nav when clicking a link
    navLinks.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
        closeMenu();
      })
    );

    // Close on Escape key and click outside
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (e) => {
      if (!navbar.contains(e.target)) closeMenu();
    });
  }
});
