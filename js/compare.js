// Search renders cards in batches. The selection survives navigation in this tab.
export const maxPackages = 6;
export function selectedPackages() {
  try {
    return (sessionStorage.getItem('compare') || '').split(',').filter(id => /^[\w.~-]+$/.test(id)).slice(0, maxPackages);
  } catch { return []; }
}

export function saveSelection(ids) {
  try { sessionStorage.setItem('compare', ids.join(',')); } catch { /* Links work without storage. */ }
}

if (!document.querySelector('#compare')) {
  const tray = document.createElement('div');
  tray.id = 'compare-tray';
  tray.hidden = true;
  tray.innerHTML = '<span role="status"></span><a></a><button type="button">Clear</button>';
  const [notice, link, clear] = tray.children;
  document.body.append(tray);
  let ids = selectedPackages();

  function syncButtons() {
    for (const button of document.querySelectorAll('[data-compare]')) {
      button.setAttribute('aria-pressed', ids.includes(button.dataset.compare));
    }
  }

  function refresh() {
    tray.hidden = !ids.length;
    link.href = '/compare.html?packages=' + ids.join(',');
    link.textContent = 'Compare (' + ids.length + ') →';
    notice.textContent = '';
    syncButtons();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-compare]');
    if (!button && event.target !== clear) return;
    event.preventDefault();
    const id = button?.dataset.compare;
    if (!button) ids = [];
    else if (ids.includes(id)) ids = ids.filter(value => value !== id);
    else if (ids.length === maxPackages) {
      notice.textContent = 'Remove a package to add another.';
      return;
    } else ids.push(id);
    saveSelection(ids);
    refresh();
  });
  const results = document.querySelector('#results');
  if (results) new MutationObserver(syncButtons).observe(results, { childList: true });
  addEventListener('pageshow', event => {
    if (event.persisted) {
      ids = selectedPackages();
      refresh();
    }
  });
  refresh();
}
