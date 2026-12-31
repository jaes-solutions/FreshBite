(() => {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const menu = navbar.querySelector('#mobile-menu');
  const button = navbar.querySelector('.menu-button');
  function setOpen(open) {
    menu.classList.toggle('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  window.toggleMenu = () => setOpen(button.getAttribute('aria-expanded') !== 'true');
  navbar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { setOpen(false); button.focus(); }
  });
  menu.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  const desktop = window.matchMedia('(min-width: 801px)');
  desktop.addEventListener('change', () => { if (desktop.matches) setOpen(false); });
})();
