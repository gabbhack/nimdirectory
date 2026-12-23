// Apply the saved preference before the first paint, even on a package page.
const root = document.documentElement;
if (location.pathname === '/' && location.search) root.classList.add('filtered');
root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
} catch { /* Storage is optional. */ }

addEventListener('DOMContentLoaded', () => {
  const theme = document.querySelector('#theme');
  const pressed = () => theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  pressed();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    pressed();
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Private browsing. */ }
  });

  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) showMenu(false);
  });
  let current = location.pathname;
  if (current.startsWith('/docs/')) current = '/docs/';
  if (current.startsWith('/analytics/')) current = '/analytics.html';
  for (const link of nav.querySelectorAll('a')) {
    if (link.getAttribute('href') === current) link.setAttribute('aria-current', 'page');
  }

  const status = document.querySelector('#copy-result');
  if (!status) return;
  // Keep the README close to the install command on narrow screens.
  if (matchMedia('(max-width: 860px)').matches) document.querySelector('.metadata').open = false;
  if (location.hash === '#used-by' && document.querySelector('#used-by')) document.querySelector('#used-by').open = true;
  const choice = document.querySelector('.install-choice');
  if (choice) {
    try {
      const saved = localStorage.getItem('installer');
      for (const option of choice.querySelectorAll('input')) {
        if (option.value === saved) option.checked = true;
      }
    } catch { /* Storage is optional. */ }
    choice.addEventListener('change', event => {
      status.textContent = '';
      try { localStorage.setItem('installer', event.target.value); } catch { /* Private browsing. */ }
    });
  }
  for (const command of document.querySelectorAll('.command input')) {
    command.addEventListener('click', () => command.select());
  }
  let timeout;
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(target.value ?? target.textContent);
      status.textContent = 'Copied!';
    } catch {
      if (target.select) {
        target.focus();
        target.select();
      } else getSelection().selectAllChildren(target);
      status.textContent = 'Selected — copy manually';
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { status.textContent = ''; }, 2500);
  }));
});
