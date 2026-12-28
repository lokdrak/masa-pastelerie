/**
 * MASA Pastelerie — Animaciones de entrada, navegación móvil y capítulos
 */

export function initMotionAndNav(openPortalFn) {
  // Revelados suaves al hacer scroll
  const revealTargets = document.querySelectorAll('.reveal-item');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Sincronización de capítulos laterales y links activos del navbar
  const sections = ['manifiesto', 'carta', 'especiales', 'contacto']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navLinks = document.querySelectorAll('.site-nav__link');
  const dots = document.querySelectorAll('.chapter-nav__dot');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
          });
          dots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.target === activeId);
          });
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      if (typeof openPortalFn === 'function') openPortalFn();
      const target = document.getElementById(dot.dataset.target);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Menú móvil táctil
  const menuBtn = document.getElementById('menu-toggle-btn');
  const mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    mobileNav?.classList.remove('is-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }

  menuBtn?.addEventListener('click', () => {
    const opening = !mobileNav?.classList.contains('is-open');
    mobileNav?.classList.toggle('is-open', opening);
    menuBtn.setAttribute('aria-expanded', String(opening));
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });
}
