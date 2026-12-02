(() => {
  const viewer = document.querySelector('#photo-dialog');
  if (viewer && typeof viewer.showModal === 'function') {
    const original = document.createElement('a');
    original.textContent = 'Bild in voller Größe öffnen';
    original.target = '_blank';
    original.rel = 'noopener';
    viewer.append(original);
    document.querySelectorAll('a[data-photo]').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const img = viewer.querySelector('img');
        img.src = link.href;
        img.alt = link.querySelector('img')?.alt || link.dataset.photo;
        original.href = link.href;
        viewer.querySelector('p').textContent = link.dataset.photo;
        viewer.showModal();
      });
    });
    viewer.querySelector('button').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  }
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const closeNav = () => {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.sr-only').textContent = 'Menü öffnen';
    mobileNav.hidden = true;
  };
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.querySelector('.sr-only').textContent = open ? 'Menü öffnen' : 'Menü schließen';
      mobileNav.hidden = open;
    });
    mobileNav.addEventListener('click', event => { if (event.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !mobileNav.hidden) { closeNav(); toggle.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) closeNav(); });
  }

  const links = [...document.querySelectorAll('.menu-nav [data-category]')];
  const sections = [...document.querySelectorAll('[data-menu-category]')];
  const chooseCategory = (category, animate = true) => {
    if (category !== 'all' && !sections.some(section => section.dataset.menuCategory === category)) category = 'all';
    for (const section of sections) {
      section.hidden = category !== 'all' && section.dataset.menuCategory !== category;
      section.classList.remove('is-turning');
      if (!section.hidden && animate) {
        // Restart the page-turn animation when the same category is chosen again.
        void section.offsetWidth;
        section.classList.add('is-turning');
      }
    }
    for (const link of links) {
      if (link.dataset.category === category) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };
  for (const link of links) {
    link.addEventListener('click', event => {
      event.preventDefault();
      chooseCategory(link.dataset.category);
      history.replaceState(null, '', link.getAttribute('href'));
    });
  }
  sections.forEach(section => section.querySelectorAll('.dish').forEach((dish, index) => dish.style.setProperty('--row', index)));
  const initial = location.hash.startsWith('#menu-') ? location.hash.slice(6) : 'pizza';
  if (links.length && sections.length) chooseCategory(initial, false);
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#menu-')) chooseCategory(location.hash.slice(6), false);
  });

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.12});
    document.querySelectorAll('.intro-copy,.food-story-copy,.menu-intro,.gelato-copy,.visit-heading,.ice-spread figure,.album figure').forEach(element => observer.observe(element));
  }
})();
