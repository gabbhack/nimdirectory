import { searchSymbols } from './docs-search.js';

const query = document.querySelector('#docs-query');
const results = document.querySelector('#docs-results');
const status = document.querySelector('#docs-status');
const more = document.querySelector('#docs-more');
let matches = [], limit = 0;

function show() {
  const slice = matches.slice(limit, limit + 30);
  for (const item of slice) {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = item.url;
    link.textContent = item.id + ' / ' + item.module + ' · ' + item.name;
    const signature = document.createElement('code');
    signature.textContent = item.signature;
    row.append(link, signature);
    results.append(row);
  }
  limit += slice.length;
  more.hidden = limit === matches.length;
  status.textContent = matches.length ? 'Showing ' + limit + ' of ' + matches.length + ' matching symbols.' : 'No matching symbols.';
}

if (results) {
  const term = new URLSearchParams(location.search).get('q')?.trim();
  if (term) {
    query.value = term;
    status.textContent = 'Searching APIs…';
    try {
      const response = await fetch('/js/symbols.json');
      if (!response.ok) throw Error();
      matches = searchSymbols(await response.json(), term);
      show();
      more.addEventListener('click', show);
    } catch { status.textContent = 'API search is unavailable. Browse the modules below.'; }
  }
}

const play = document.querySelector('#docs-play');
if (play) {
  const { playUrl } = await import('./play.js');
  const url = playUrl(document.querySelector('#docs-code').textContent, play.dataset.package === 'std' ? [] : [play.dataset.package], play.dataset.commit, play.dataset.compiler || undefined);
  if (url) {
    play.href = url;
    play.hidden = false;
  }
}
