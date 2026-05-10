// ─── Navbar: transparent → solid on scroll ───
const navbar = document.getElementById('navbar');

function updateNav() {
  if (window.scrollY > 60) {
    navbar.classList.replace('transparent', 'solid');
  } else {
    navbar.classList.replace('solid', 'transparent');
  }
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();


// ─── Mobile hamburger menu ───
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

hamburger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});


// ─── Smooth scroll for anchor links ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ─── Fade-in on scroll (IntersectionObserver) ───
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));


// ─── Hero parallax (subtle) ───
const heroBg = document.querySelector('.hero-bg');

window.addEventListener('scroll', () => {
  if (!heroBg) return;
  const offset = window.scrollY * 0.3;
  heroBg.style.transform = `scale(1.04) translateY(${offset}px)`;
}, { passive: true });


// ─── Animate hero bg on load ───
window.addEventListener('load', () => {
  if (heroBg) heroBg.style.transform = 'scale(1) translateY(0)';
});
