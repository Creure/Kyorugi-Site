const menuButton = document.querySelector('.menu-toggle');
const header = document.querySelector('.topbar');
const year = document.querySelector('#year');

if (year) year.textContent = String(new Date().getFullYear());
if (menuButton && header) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Abrir menú' : 'Cerrar menú');
    header.classList.toggle('menu-open', !expanded);
  });
  header.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    header.classList.remove('menu-open');
  }));
}
