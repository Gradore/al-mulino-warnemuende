(() => {
  // Keep the decorative rotor independent of the gallery and menu scripts.
  const seal = document.querySelector('.mill-mark');
  if (!seal) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const setPaused = paused => {
    seal.setAttribute('aria-pressed', String(paused));
    seal.title = paused ? 'Mühlenflügel drehen' : 'Mühlenflügel anhalten';
  };
  const syncMotion = () => { seal.classList.remove('motion-opt-in'); setPaused(motion.matches); };
  syncMotion();
  seal.disabled = false;
  if (motion.addEventListener) motion.addEventListener('change', syncMotion);
  else if (motion.addListener) motion.addListener(syncMotion);
  seal.addEventListener('click', () => {
    const paused = seal.getAttribute('aria-pressed') !== 'true';
    seal.classList.toggle('motion-opt-in', !paused);
    setPaused(paused);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => seal.classList.toggle('is-offscreen', !entry.isIntersecting));
    observer.observe(seal);
  }
})();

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
  const pages = document.querySelector('#menu-pages');
  const controls = document.querySelector('.book-controls');
  let active = -1;
  let leaf;
  const chooseCategory = (category, animate = true) => {
    if (category !== 'all' && !sections.some(section => section.dataset.menuCategory === category)) category = 'all';
    const next = sections.findIndex(section => section.dataset.menuCategory === category);
    leaf?.remove();
    if (animate && active >= 0 && next >= 0 && active !== next && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const outgoing = sections[active];
      const paper = outgoing.cloneNode(true);
      paper.removeAttribute('id');
      paper.removeAttribute('aria-labelledby');
      paper.removeAttribute('data-menu-category');
      paper.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      paper.className = 'turn-leaf ' + (next > active ? 'forward' : 'backward');
      paper.setAttribute('aria-hidden', 'true');
      paper.inert = true;
      paper.style.left = outgoing.offsetLeft + 'px';
      paper.style.top = outgoing.offsetTop + 'px';
      paper.style.width = outgoing.offsetWidth + 'px';
      pages.append(paper);
      leaf = paper;
      paper.addEventListener('animationend', event => { if (event.target === paper) paper.remove(); });
    }
    active = next;
    controls.hidden = false;
    controls.querySelector('span').textContent = next < 0 ? 'Gesamte Karte' : (next + 1) + ' / ' + sections.length + ' · ' + sections[next].querySelector('h3').textContent;
    controls.querySelector('[data-step="-1"]').disabled = next <= 0;
    controls.querySelector('[data-step="1"]').disabled = next === sections.length - 1;
    for (const section of sections) {
      section.hidden = category !== 'all' && section.dataset.menuCategory !== category;
      section.classList.remove('is-turning');
      if (!section.hidden && animate && category !== 'all') {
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
  function stepPage(step) {
    const target = sections[active + step];
    if (!target) return;
    chooseCategory(target.dataset.menuCategory);
    history.replaceState(null, '', '#' + target.id);
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-step]');
    if (button) stepPage(Number(button.dataset.step));
  });
  let start;
  pages.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : null;
  }, {passive:true});
  pages.addEventListener('touchcancel', () => { start = null; });
  pages.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start[0];
    const dy = event.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(dy)) stepPage(dx < 0 ? 1 : -1);
  }, {passive:true});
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
