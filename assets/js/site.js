(() => {
  const menu = document.querySelector('[data-mobile-menu]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const close = document.querySelector('[data-menu-close]');
  const closeMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open');
  };
  if (menu && toggle) {
    toggle.addEventListener('click', () => {
      const open = !menu.classList.contains('open');
      menu.classList.toggle('open', open); menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('menu-open', open);
    });
    close?.addEventListener('click', closeMenu);
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  }
  const path = location.pathname.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const target = new URL(link.href, location.origin).pathname.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
    if (target === path || (target !== '/' && path.startsWith(target + '/'))) link.setAttribute('aria-current', 'page');
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
