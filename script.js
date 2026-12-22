const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');
const header = document.getElementById('siteHeader');

/* Mobile navigation */
const closeMenu = () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
};

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', event => {
  if (!navLinks.classList.contains('open')) return;
  if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

/* Header elevation on scroll */
const updateHeader = () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
};
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Active navigation link */
const sectionLinks = [...navLinks.querySelectorAll('a[href^="#"]')];
const sections = sectionLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', isActive && !link.classList.contains('nav-cta'));
        if (isActive) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(section => activeObserver.observe(section));
}

/* Reveal on scroll */
const prefersReducedMotion =
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  const revealElements = document.querySelectorAll(
    '.hero-intro, .hero-visual, .hero-stats, .section-head, .panel, .project, .skill-card, .personal-skills, .cert-card, .contact-inner'
  );

  revealElements.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(element);
  });

  document.body.classList.add('reveal-ready');
}
