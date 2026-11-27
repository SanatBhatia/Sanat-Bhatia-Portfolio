const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
  }));
}

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');
const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  const lightIsActive = theme === 'light';
  if (themeIcon) themeIcon.textContent = lightIsActive ? '☾' : '☼';
  if (themeLabel) themeLabel.textContent = lightIsActive ? 'Dark' : 'Light';
  if (themeToggle) {
    const nextTheme = lightIsActive ? 'dark' : 'light';
    themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
    themeToggle.setAttribute('title', `Switch to ${nextTheme} mode`);
  }
  try { localStorage.setItem('sanat-portfolio-theme', theme); } catch (_) {}
}

let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('sanat-portfolio-theme') || 'dark'; } catch (_) {}
setTheme(savedTheme === 'light' ? 'light' : 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
