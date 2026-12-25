(() => {
  const menu = document.querySelector('[data-mobile-menu]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const close = document.querySelector('[data-menu-close]');

  if (menu && toggle) {
    let previousFocus = null;

    const getFocusable = () =>
      [...menu.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )].filter(el => el.getClientRects().length > 0);

    const openMenu = () => {
      previousFocus = document.activeElement;

      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');

      close?.focus();
    };

    const closeMenu = () => {
      if (!menu.classList.contains('open')) return;

      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');

      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      } else {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => {
      if (menu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    close?.addEventListener('click', closeMenu);

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
      if (!menu.classList.contains('open')) return;

      if (event.key === 'Escape') {
        closeMenu();
        return;
      }

      if (event.key === 'Tab') {
        const items = getFocusable();

        if (!items.length) return;

        const first = items[0];
        const last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1020) {
        closeMenu();
      }
    });
  }

  const path = location.pathname
    .replace(/index\.html$/, '')
    .replace(/\/+$/, '') || '/';

  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const target = new URL(link.href, location.origin).pathname
      .replace(/index\.html$/, '')
      .replace(/\/+$/, '') || '/';

    if (
      target === path ||
      (target !== '/' && path.startsWith(target + '/'))
    ) {
      link.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
