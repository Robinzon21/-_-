
/* ═══ MOBILE MENU ═══ */
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

/* ═══ HEADER SCROLL ═══ */
const header = document.getElementById('header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 100) {
    header.style.background = 'rgba(44, 36, 32, 0.95)';
  } else {
    header.style.background = 'rgba(44, 36, 32, 0.85)';
  }
  lastScroll = y;
}, { passive: true });

/* ═══ SCROLL REVEAL ═══ */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => revealObserver.observe(el));

/* ═══ STEAM PARTICLES ═══ */
const steamContainer = document.getElementById('steamContainer');
function createSteam() {
  const count = window.innerWidth < 600 ? 12 : 22;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'steam';
    s.style.left = Math.random() * 100 + '%';
    s.style.height = (40 + Math.random() * 80) + 'px';
    s.style.animationDuration = (6 + Math.random() * 8) + 's';
    s.style.animationDelay = (Math.random() * 10) + 's';
    s.style.opacity = 0;
    steamContainer.appendChild(s);
  }
}
createSteam();

/* ═══ SMOOTH SCROLL ═══ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      const offset = 70;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});
