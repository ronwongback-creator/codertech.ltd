const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

function setMenu(open) {
  navMenu?.classList.toggle('open', open);
  navToggle?.setAttribute('aria-expanded', String(open));
  navToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle?.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
