import { autocomplete } from './autocomplete.js';
import Fuse from './fuse.js';

const $ = selector => document.querySelector(selector);
const input = $('#search');
const full = $('#full-text');
const sort = $('#sort');
const status = $('#status');
const results = $('#results');
const more = $('#more');
const activeTag = $('#active-tag');
const batchSize = 24;
const number = new Intl.NumberFormat('en');
let packages, byId, fuse, matches, params, timer;
let revision = 0;
let showSuggestions = false;

const suggest = autocomplete(input, option => {
  input.value = option.tag ? '' : option.text;
  update({ tag: option.tag || params.get('tag') });
});

function snippet(el, text) {
  // Render only the highlight boundaries, never HTML from the search index.
  const pieces = text.split(/<\/?mark>/);
  const query = input.value.trim().toLowerCase();
  el.className = 'excerpt';
  for (const [i, piece] of pieces.entries()) {
    const value = piece.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
    if (i % 2 === 0) {
      el.append(value);
      continue;
    }
    // Pagefind marks whole tokens, sometimes including function arguments.
    const at = value.toLowerCase().indexOf(query);
    const mark = document.createElement('mark');
    if (at < 0) {
      mark.textContent = value;
      el.append(mark);
    } else {
      mark.textContent = value.slice(at, at + query.length);
      el.append(value.slice(0, at), mark, value.slice(at + query.length));
    }
  }
}

function card(pkg, fragment) {
  const el = $('#card').content.firstElementChild.cloneNode(true);
  const find = selector => el.querySelector(selector);
  const link = find('.package-link');
  find('h2').textContent = pkg.name;
  link.setAttribute('aria-label', pkg.name);
  link.href = `/pkg/${encodeURIComponent(pkg.id)}.html`;
  find('.version').textContent = pkg.archived ? 'Archived' : pkg.version || '';
  if (pkg.stars == null) find('.stars').remove();
  else {
    find('.stars span').textContent = number.format(pkg.stars);
    find('.stars').setAttribute('aria-label', `${pkg.stars} stars`);
  }
  if (fragment?.excerpt) {
    snippet(find('p'), fragment.excerpt);
    const anchor = fragment.sub_results?.[0]?.url.split('#')[1];
    if (anchor?.startsWith('readme-')) link.href = link.getAttribute('href') + '#' + anchor;
  } else find('p').textContent = pkg.description || 'No description available.';
  const tags = find('.tags');
  if (pkg.nimony && params.get('nimony') !== '1') {
    const badge = document.createElement('a');
    badge.className = 'badge';
    badge.href = '/?nimony=1';
    badge.textContent = 'Nimony';
    tags.append(badge);
  }
  const topics = pkg.tags.filter(tag => !pkg.nimony || !/^(nimony|nim[ -]?3)$/i.test(tag));
  for (const tag of topics.slice(0, pkg.nimony ? 2 : 3)) {
    const a = document.createElement('a');
    a.className = 'tag';
    a.textContent = tag;
    a.dataset.tag = tag;
    a.href = '/?tag=' + encodeURIComponent(tag);
    tags.append(a);
  }
  const repo = find('.repo');
  if (pkg.url) {
    repo.href = pkg.url;
    repo.title = pkg.url;
    find('.repo span').textContent = pkg.owner || 'Repository';
  } else repo.remove();
  find('.license').textContent = pkg.license || '';
  if (pkg.updated) {
    const date = find('time');
    date.textContent = date.dateTime = pkg.updated;
    date.title = `Last commit: ${pkg.updated}`;
  } else find('time').remove();
  return el;
}

async function appendBatch() {
  const current = revision;
  const start = results.childElementCount;
  more.hidden = true;
  try {
    const batch = matches.slice(start, start + batchSize);
    // Fetch only visible fragments. Reuse these for README completions.
    const fragments = batch[0]?.data ? await Promise.all(batch.map(hit => hit.data())) : null;
    if (current !== revision) return;
    if (fragments) {
      results.append(...fragments.map(fragment => card(byId.get(fragment.meta.pid), fragment)));
    } else {
      results.append(...batch.map(pkg => card(pkg)));
    }
    more.hidden = results.childElementCount >= matches.length;
    return fragments;
  } catch (error) {
    if (current === revision) searchFailed(error);
  }
}

function searchFailed(error) {
  status.textContent = 'Could not load full-text results. Turn off Full text to search package details.';
  console.error(error);
}

function quickSearch(q, nimony, tag) {
  let items = q ? fuse.search(q).map(hit => hit.item) : packages.slice();
  if (nimony) items = items.filter(pkg => pkg.nimony);
  if (tag) items = items.filter(pkg => pkg.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
  return items;
}

async function textSearch(q, nimony, tag) {
  const pagefind = await import('/pagefind/pagefind.js');
  const filters = {};
  if (nimony) filters.collection = 'nimony';
  if (tag) filters.tag = tag.toLowerCase();
  const order = sort.value;
  const options = { filters };
  if (order !== 'relevance') options.sort = { [order]: order === 'name' ? 'asc' : 'desc' };
  return (await pagefind.search(q, options)).results;
}

// Pagefind highlights whole tokens (e.g. `drawText(x,`). Complete just the
// identifier, keeping the earlier words of a multi-word query intact.
function readmeTerms(q, fragments) {
  const prefix = q.match(/[\p{L}\d_]+$/u)?.[0].toLowerCase();
  if (!prefix) return [];
  const terms = new Map();
  for (const fragment of fragments) {
    for (const [, token] of fragment.excerpt.matchAll(/<mark>(.*?)<\/mark>/gu)) {
      for (const word of token.match(/[\p{L}\d_]+/gu) || []) {
        if (word.length <= prefix.length || word.length > 64 || !word.toLowerCase().startsWith(prefix)) continue;
        terms.set(word.toLowerCase(), { text: q.slice(0, -prefix.length) + word, detail: 'Full text' });
        if (terms.size === 3) return [...terms.values()];
      }
    }
  }
  return [...terms.values()];
}

function completions(q, items, fragments = []) {
  const term = q.toLowerCase();
  const tags = new Set();
  const names = new Set();
  const choices = [];
  for (const pkg of items) {
    const name = pkg.name.toLowerCase();
    if (name.startsWith(term) && !names.has(name) && names.size < 5) {
      choices.push({ text: pkg.name, detail: 'Package' });
      names.add(name);
    }
    for (const tag of pkg.tags) {
      if (tag.toLowerCase().startsWith(term)) tags.add(tag.toLowerCase());
    }
    if (names.size >= 5 && tags.size >= 2) break;
  }
  for (const choice of readmeTerms(q, fragments)) {
    if (!names.has(choice.text.toLowerCase())) choices.push(choice);
  }
  for (const tag of [...tags].slice(0, 2)) choices.push({ text: tag, detail: 'Tag', tag });
  if (!choices.length && !fragments.length) {
    for (const pkg of items.slice(0, 4)) choices.push({ text: pkg.name, detail: pkg.owner || 'Package' });
  }
  return choices.slice(0, 8);
}

async function render(typing = false) {
  if (!packages) return;
  const current = ++revision;
  const q = input.value.trim();
  const nimony = params.get('nimony') === '1';
  const tag = params.get('tag');
  const filtered = Boolean(q || tag);
  const order = params.get('sort');
  sort.options[0].disabled = !q;
  sort.value = ['name', 'stars', 'updated'].includes(order) ? order : q ? 'relevance' : 'stars';
  $('#nimony-note').hidden = !nimony;
  for (const id of ['all', 'nimony']) {
    if ((id === 'nimony') === nimony) $('#' + id).setAttribute('aria-current', 'page');
    else $('#' + id).removeAttribute('aria-current');
  }
  input.placeholder = full.checked ? 'Search READMEs' : 'Search packages';
  for (const a of document.querySelectorAll('.suggestions a')) {
    const topic = nimony ? a.dataset.nimony : a.dataset.nim;
    a.dataset.tag = a.textContent = topic;
    a.href = `/?${nimony ? 'nimony=1&' : ''}tag=${encodeURIComponent(topic)}`;
    a.classList.toggle('selected', topic === tag);
  }
  suggest([]);
  $('#clear').hidden = !filtered;
  activeTag.hidden = !tag;
  activeTag.textContent = tag ? `${tag} ×` : '';
  activeTag.setAttribute('aria-label', `Remove tag ${tag}`);
  more.hidden = true;
  results.replaceChildren();
  if (full.checked && q) {
    status.textContent = 'Searching packages and READMEs…';
    try {
      const hits = await textSearch(q, nimony, tag);
      if (current !== revision) return;
      matches = hits;
    } catch (error) {
      if (current === revision) searchFailed(error);
      return;
    }
  } else {
    matches = quickSearch(q, nimony, tag);
    if (typing && q && showSuggestions) suggest(completions(q, matches));
    if (sort.value === 'stars') matches.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
    if (sort.value === 'updated') matches.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    if (sort.value === 'name') matches.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  }
  status.textContent = matches.length === 0 ? 'No packages found. Try a different search or tag.'
    : filtered ? `${number.format(matches.length)} result${matches.length === 1 ? '' : 's'}` : '';
  const fragments = await appendBatch();
  if (fragments && typing && showSuggestions && current === revision) {
    suggest(completions(q, fragments.map(f => byId.get(f.meta.pid)), fragments));
  }
}

function update(changes, typing = false) {
  clearTimeout(timer);
  for (const [key, value] of Object.entries({ q: input.value.trim(), ...changes })) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const url = params.size ? `/?${params}` : '/';
  if (location.pathname + location.search !== url) {
    history[typing ? 'replaceState' : 'pushState'](null, '', url);
  }
  render(typing);
}

function restore() {
  clearTimeout(timer);
  params = new URLSearchParams(location.search);
  input.value = params.get('q') || '';
  full.checked = params.get('full') === '1';
  render();
}

restore();
addEventListener('popstate', restore);
full.addEventListener('change', () => update({ full: full.checked ? '1' : '' }));
input.addEventListener('keydown', event => {
  if (event.key === 'Escape') showSuggestions = false;
});
input.addEventListener('blur', () => { showSuggestions = false; });
input.addEventListener('input', () => {
  showSuggestions = true;
  ++revision;
  suggest([]);
  clearTimeout(timer);
  timer = setTimeout(() => update({}, true), 130);
});
input.form.addEventListener('submit', event => {
  event.preventDefault();
  update({});
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.altKey && !event.metaKey &&
      !event.target.matches('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    input.focus();
  }
});
document.addEventListener('click', event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const a = event.target.closest('a[data-tag], #all, #nimony');
  if (!a) return;
  event.preventDefault();
  if (a.dataset.tag) {
    update({ tag: params.get('tag') === a.dataset.tag ? '' : a.dataset.tag });
    if (results.contains(a) || !a.isConnected) $('.toolbar').scrollIntoView();
  } else update({ nimony: a.id === 'nimony' ? '1' : '' });
});
activeTag.addEventListener('click', () => update({ tag: '' }));
$('#clear').addEventListener('click', () => {
  input.value = '';
  update({ tag: '' });
  input.focus();
});
sort.addEventListener('change', () => update({ sort: sort.value === 'relevance' ? '' : sort.value }));
more.addEventListener('click', appendBatch);

try {
  const response = await fetch('/js/packages.json');
  if (!response.ok) throw new Error(response.statusText);
  packages = await response.json();
  byId = new Map(packages.map(pkg => [pkg.id, pkg]));
  fuse = new Fuse(packages, {
    keys: [
      { name: 'name', weight: 5 }, { name: 'aliases', weight: 4 }, { name: 'tags', weight: 3 },
      { name: 'owner', weight: 2 }, { name: 'author', weight: 2 }, { name: 'description', weight: 1 },
    ],
    threshold: 0.3, ignoreLocation: true,
  });
  $('#all span').textContent = number.format(packages.length);
  if (!packages.some(pkg => pkg.stars != null)) sort.options[1].textContent = 'Registry order';
  render(document.activeElement === input);
} catch (error) {
  status.textContent = 'Could not load the package index. Reload the page to try again.';
  console.error(error);
}
