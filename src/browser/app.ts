// Apply the saved preference before the first paint, even on a package page.
const root = document.documentElement;
if (location.pathname === '/') {
  if (location.search) root.classList.add('filtered');
  // Leave filter-only URLs to the search module, which knows which catalogue they need.
  const query = new URLSearchParams(location.search).get('q')?.trim();
  if (!location.search || query) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'fetch';
    link.crossOrigin = 'anonymous';
    link.href = query ? '/js/packages.json' : '/js/initial.json';
    document.head.append(link);
  }
}
root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
} catch {
  /* Storage is optional. */
}

addEventListener('DOMContentLoaded', () => {
  const theme = document.getElementById('theme')!;
  const pressed = () => theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  pressed();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    pressed();
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      /* Private browsing. */
    }
  });

  const menu = document.getElementById('menu')!;
  const nav = document.getElementById('nav')!;
  function showMenu(open: boolean) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && !menu.contains(event.target)) showMenu(false);
  });
  let current = location.pathname;
  if (current.startsWith('/docs/')) current = '/docs/';
  if (current.startsWith('/analytics/') || current.startsWith('/years/')) current = '/analytics.html';
  for (const link of nav.querySelectorAll('a')) {
    if (link.getAttribute('href') === current) link.setAttribute('aria-current', 'page');
  }

  const status = document.querySelector('#copy-result');
  if (!status) return;
  // Keep the README close to the install command on narrow screens.
  if (matchMedia('(max-width: 860px)').matches) document.querySelector<HTMLDetailsElement>('.metadata')!.open = false;
  const consumers = document.querySelector<HTMLDetailsElement>('#used-by');
  if (location.hash === '#used-by' && consumers) consumers.open = true;
  const choice = document.querySelector('.install-choice');
  if (choice) {
    try {
      const saved = localStorage.getItem('installer');
      for (const option of choice.querySelectorAll('input')) {
        if (option.value === saved) option.checked = true;
      }
    } catch {
      /* Storage is optional. */
    }
    choice.addEventListener('change', (event) => {
      status.textContent = '';
      if (!(event.target instanceof HTMLInputElement)) return;
      try {
        localStorage.setItem('installer', event.target.value);
      } catch {
        /* Private browsing. */
      }
    });
  }
  for (const command of document.querySelectorAll<HTMLInputElement>('.command input')) {
    command.addEventListener('click', () => command.select());
  }
  let timeout: ReturnType<typeof setTimeout>;
  const copy = async (target: HTMLElement) => {
    try {
      await navigator.clipboard.writeText(target instanceof HTMLInputElement ? target.value : target.textContent);
      status.textContent = 'Copied!';
    } catch {
      if (target instanceof HTMLInputElement) {
        target.focus();
        target.select();
      } else getSelection()?.selectAllChildren(target);
      status.textContent = 'Selected — copy manually';
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.textContent = '';
    }, 2500);
  };
  for (const button of document.querySelectorAll<HTMLElement>('[data-copy]')) {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.copy ?? '');
      if (target) copy(target).catch(console.error);
    });
  }
});
