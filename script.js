// Mobile nav
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Theme toggle (dusk / dawn) — in-memory only, no storage
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
themeToggle.addEventListener('click', () => {
  const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', next);
});

// Hero sun — smooth eased follow on scroll
const heroSun = document.getElementById('heroSun');
const hero = document.getElementById('home');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let targetSunProgress = 0;
let sunProgress = 0;
const SUN_LERP = prefersReducedMotion ? 1 : 0.055;

function readSunTarget() {
  const heroHeight = hero.offsetHeight || 1;
  targetSunProgress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
}

function animateSun() {
  sunProgress += (targetSunProgress - sunProgress) * SUN_LERP;
  if (Math.abs(targetSunProgress - sunProgress) < 0.0005) {
    sunProgress = targetSunProgress;
  }
  heroSun.style.transform = `translate(-50%, ${sunProgress * 130}px)`;
  heroSun.style.opacity = String(1 - sunProgress * 0.6);
  requestAnimationFrame(animateSun);
}

window.addEventListener('scroll', readSunTarget, { passive: true });
readSunTarget();
requestAnimationFrame(animateSun);

// Scroll reveal — slow, subtle entrance
if (!prefersReducedMotion) {
  const revealTargets = document.querySelectorAll(
    '#about .about-grid > *, #skills .section-head, #skills .skill-card, ' +
    '#portfolio .section-head, #portfolio .project-card, ' +
    '#experience .section-head, #experience .t-item, ' +
    '#contact .contact-grid > *'
  );
  revealTargets.forEach((el, index) => {
    el.classList.add('scroll-reveal');
    el.style.transitionDelay = `${Math.min(index %5, 4) * 0.07}s`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.7 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  document.querySelectorAll('.scroll-reveal').forEach((el) => el.classList.add('is-visible'));
}

// Stars in contact/footer sky (dark mode)
const starsLayer = document.createElement('div');
const contactSection = document.getElementById('contact');
contactSection.style.position = 'relative';
for (let i = 0; i < 60; i++){
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2 + 1;
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + '%';
  s.style.top = Math.random() * 100 + '%';
  s.style.opacity = Math.random() * 0.6 + 0.2;
  starsLayer.appendChild(s);
}
starsLayer.style.position = 'absolute';
starsLayer.style.inset = '0';
starsLayer.style.zIndex = '1';
starsLayer.style.pointerEvents = 'none';
contactSection.prepend(starsLayer);

// Demo form submit
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formNote').textContent = "Thanks! (Demo only — no message was actually sent.)";
});
