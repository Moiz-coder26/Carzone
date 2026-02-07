const btnel = document.querySelector(".btn-mobile-nav");
const headerel = document.querySelector(".header-main");
btnel.addEventListener("click", function () {
  headerel.classList.toggle("nav-open");
});

const yearel = document.querySelector(".year");
const currentyear = new Date().getFullYear();
if (yearel) yearel.textContent = currentyear;

// sticky nav observer (adds/removes `sticky` on body)
const secherel = document.querySelector(".section-main");
if (secherel) {
  const obs = new IntersectionObserver(
    function (entries) {
      const ent = entries[0];
      if (!ent.isIntersecting) {
        document.body.classList.add("sticky");
      } else {
        document.body.classList.remove("sticky");
      }
    },
    { root: null, threshold: 0 }
  );
  obs.observe(secherel);
}

// Scroll reveal for many page elements and add animated border class
const revealTargets = [];

// selectors to reveal on scroll
const revealSelectors = [
  ".feature",
  ".feature-logo img",
  ".btn",
  ".main-nav-link",
  ".gallery-itmes img",
  ".testimonial",
  ".cta-img-box",
  ".header-img",
  ".footer-link",
  ".step-text",
  ".step-img",
];

revealSelectors.forEach((sel) => {
  document.querySelectorAll(sel).forEach((el) => revealTargets.push(el));
});

if (revealTargets.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
      });
    },
    { root: null, threshold: 0.12 }
  );

  revealTargets.forEach((t) => revealObserver.observe(t));
}
