document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.nav-toggle');
  const currentPage = location.pathname.replace(/\/index\.html$/, '/');
  const openMenuLabel = toggle?.getAttribute('aria-label') || '開啟選單';
  const closeMenuLabel = toggle?.dataset.closeLabel || '關閉選單';
  nav?.querySelectorAll('a').forEach(link => {
    if (link.origin === location.origin && link.pathname === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
  });
  const closeMenu = () => {
    nav?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', openMenuLabel);
    document.body.classList.remove('menu-open');
  };
  toggle?.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? closeMenuLabel : openMenuLabel);
    document.body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (!nav?.contains(event.target) && !toggle?.contains(event.target)) closeMenu();
  });
  const actionBar = document.querySelector('.mobile-action');
  const firstScreen = document.querySelector('.home-hero, .page-hero');
  const nearbyBookingButtons = [...document.querySelectorAll('[data-track-event="line_booking_click"]')].filter(button => !button.closest('.mobile-action') && !button.classList.contains('nav-booking'));
  const updateActionBar = () => {
    if (!actionBar || !firstScreen) return;
    const firstScreenGone = firstScreen.getBoundingClientRect().bottom < 0;
    const anotherBookingVisible = nearbyBookingButtons.some(button => {
      const box = button.getBoundingClientRect();
      return box.top < window.innerHeight - 70 && box.bottom > 70;
    });
    actionBar.classList.toggle('is-visible', firstScreenGone && !anotherBookingVisible);
  };
  window.addEventListener('scroll', updateActionBar, { passive: true });
  window.addEventListener('resize', updateActionBar);
  updateActionBar();
});
