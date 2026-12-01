const root = document.documentElement;
const preference = window.matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector<HTMLButtonElement>('.theme-toggle');
const themeLabel = themeButton?.querySelector('[data-theme-label]');
let explicitTheme = false;
try { explicitTheme = ['light', 'dark'].includes(localStorage.getItem('caferihsan-theme') ?? ''); } catch { /* Storage may be blocked. */ }

function applyTheme(theme: 'light' | 'dark') {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButton?.setAttribute('aria-pressed', String(dark));
  themeButton?.setAttribute('aria-label', dark ? 'Kâğıt temasına geç' : 'Gece temasına geç');
  if (themeLabel) themeLabel.textContent = dark ? 'Kâğıt' : 'Gece';
}
applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
if (themeButton) themeButton.hidden = false;
themeButton?.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  explicitTheme = true;
  applyTheme(theme);
  try { localStorage.setItem('caferihsan-theme', theme); } catch { /* Keep this session’s selection. */ }
});
preference.addEventListener('change', event => {
  if (!explicitTheme) applyTheme(event.matches ? 'dark' : 'light');
});
window.addEventListener('storage', event => {
  if (event.key !== 'caferihsan-theme') return;
  explicitTheme = event.newValue === 'light' || event.newValue === 'dark';
  applyTheme(explicitTheme ? event.newValue as 'light' | 'dark' : preference.matches ? 'dark' : 'light');
});

const header = document.querySelector<HTMLElement>('.site-header');
const sentinel = document.querySelector('.ruler');
if (header && sentinel) {
  const observer = new IntersectionObserver(([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting));
  observer.observe(sentinel);
}

const menu = document.querySelector<HTMLDialogElement>('#mobile-menu');
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const menuClose = document.querySelector<HTMLButtonElement>('.menu-close');
if (menu && menuToggle) {
  menuToggle.hidden = false;
  menuToggle.addEventListener('click', () => {
    menu.showModal();
    menuToggle.setAttribute('aria-expanded', 'true');
    root.classList.add('menu-is-open');
  });
  const closeMenu = () => menu.close();
  menu.addEventListener('cancel', event => {
    event.preventDefault();
    closeMenu();
  });
  menuClose?.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  menu.addEventListener('close', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    root.classList.remove('menu-is-open');
    menuToggle.focus();
  });
  window.matchMedia('(min-width: 48rem)').addEventListener('change', event => {
    if (event.matches && menu.open) menu.close();
  });
}
