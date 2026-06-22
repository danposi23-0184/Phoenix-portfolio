/* ═══════════════════ SCROLL ANIMATIONS & NAV ═══════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Reading progress bar ── */
  const progressBar = document.getElementById('reading-progress');
  window.addEventListener('scroll', () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  }, { passive: true });

  /* ── Intersection Observer for fade/slide animations ── */
  const animEls = document.querySelectorAll('.anim-fade, .anim-scale, .anim-slide-left, .anim-line, .anim-scale-hero, .anim-fade-only, .anim-scale-x');

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '-80px 0px -40px 0px' });

  animEls.forEach(el => animObserver.observe(el));

  /* ── Stagger containers ── */
  const staggerContainers = document.querySelectorAll('.stagger-container');

  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const container = entry.target;
        container.classList.add('visible');
        const children = container.querySelectorAll('.stagger-child');
        children.forEach((child, i) => {
          child.style.transitionDelay = `${i * 0.06}s`;
        });
        staggerObserver.unobserve(container);
      }
    });
  }, { rootMargin: '-60px 0px -20px 0px' });

  staggerContainers.forEach(el => staggerObserver.observe(el));

  /* ── Timeline dots ── */
  const dots = document.querySelectorAll('.timeline-dot');

  const dotObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        dotObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '-50px 0px -50px 0px' });

  dots.forEach(el => dotObserver.observe(el));

  /* ── Navigation ── */
  const nav = document.querySelector('.portfolio-nav');
  const navButtons = nav ? nav.querySelectorAll('button[data-section]') : [];
  const sections = ['profile', 'outputs', 'events', 'assemblies', 'seminars', 'reflection'];
  let lastScrollY = 0;

  // Scroll spy
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navButtons.forEach(btn => {
          btn.classList.toggle('active', btn.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) spyObserver.observe(el);
  });

  // Auto-hide nav on scroll
  window.addEventListener('scroll', () => {
    if (!nav) return;
    const y = window.scrollY;
    if (y > 10) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    if (y < 100 || y < lastScrollY) {
      nav.classList.remove('hidden');
    } else {
      nav.classList.add('hidden');
    }
    lastScrollY = y;
  }, { passive: true });

  // Smooth scroll on nav click
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.section);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ── Stagger GA cards with 0.2s delay ── */
  const gaContainer = document.querySelector('.ga-stagger');
  if (gaContainer) {
    const gaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gaContainer.classList.add('visible');
          const children = gaContainer.querySelectorAll('.stagger-child');
          children.forEach((child, i) => {
            child.style.transitionDelay = `${i * 0.2}s`;
          });
          gaObserver.unobserve(gaContainer);
        }
      });
    }, { rootMargin: '-60px 0px -20px 0px' });
    gaObserver.observe(gaContainer);
  }

});