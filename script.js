(function () {
  "use strict";

  /* ---------- Theme toggle (remembered per browser) ---------- */
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggle");

  try {
    var saved = localStorage.getItem("cv-theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) { /* storage may be unavailable */ }

  function updateThemeBtn() {
    var isLight = root.getAttribute("data-theme") === "light";
    themeBtn.textContent = isLight ? "\u263E Dark mode" : "\u2600 Light mode";
  }
  updateThemeBtn();

  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    updateThemeBtn();
    try { localStorage.setItem("cv-theme", next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var menu = document.getElementById("menu");
  var menuBtn = document.getElementById("menuToggle");

  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.classList.contains("nav-link")) {
      menu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Typing effect ---------- */
  var roles = ["Computer Science Student", "Cybersecurity Enthusiast", "Aspiring Co-op Trainee"];
  var typingEl = document.getElementById("typing");
  var roleIndex = 0, charIndex = 0, deleting = false;

  function type() {
    var current = roles[roleIndex];
    typingEl.textContent = current.substring(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(type, 80);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1400);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(type, 40);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 400);
    }
  }
  type();

  /* ---------- Active nav link on scroll ---------- */
  var links = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (l) {
          l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { spy.observe(s); });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Project filter ---------- */
  var filterBtns = document.querySelectorAll(".filter");
  var projects = document.querySelectorAll(".project");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      projects.forEach(function (p) {
        var show = cat === "all" || p.getAttribute("data-category") === cat;
        p.classList.toggle("hide", !show);
      });
    });
  });

  /* ---------- Back to top ---------- */
  var toTop = document.getElementById("toTop");
  var progress = document.getElementById("progress");
  window.addEventListener("scroll", function () {
    toTop.classList.toggle("show", window.scrollY > 500);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Save as PDF ---------- */
  document.getElementById("printBtn").addEventListener("click", function () {
    window.print();
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
