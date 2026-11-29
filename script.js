const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primaryNav");
const scrollProgress = document.getElementById("scrollProgress");
const year = new Date().getFullYear();

document.getElementById("year").textContent = year;
document.getElementById("currentYear").textContent = year;

function closeMenu() {
  primaryNav.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Buka navigasi");
}

menuBtn.addEventListener("click", function () {
  const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Buka navigasi" : "Tutup navigasi");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("click", function (event) {
  if (!primaryNav.contains(event.target) && !menuBtn.contains(event.target)) {
    closeMenu();
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth > 800) {
    closeMenu();
  }
});

function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.width = `${Math.min(progress * 100, 100)}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const sections = document.querySelectorAll("#home, #about, #study, #interests, #contact");
const navLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  const revealItems = document.querySelectorAll(
    ".hero-copy, .hero-art, .section-index, .about-content, .study-layout, .interests-heading, .interest-card, .contact-inner, .site-footer"
  );
  document.body.classList.add("reveal-ready");

  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}
