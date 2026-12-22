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

const suggest = autocomplete(input, option => {
  input.value = option.tag ? '' : option.text;
  update({ tag: option.tag || params.get('tag') });
});

function snippet(el, text) {
  // Render only the highlight boundaries, never HTML from the search index.
  const pieces = text.split(/<\/?mark>/);
  el.className = 'excerpt';
  for (const [i, piece] of pieces.entries()) {
    const node = i % 2 ? document.createElement('mark') : document.createTextNode('');
    node.textContent = piece.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
    el.append(node);
  }
}

function card(pkg, fragment) {
  const el = $('#card').content.firstElementChild.cloneNode(true);
  const find = selector => el.querySelector(selector);
  const link = find('h2 a');
  link.textContent = pkg.name;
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
  if (pkg.nimony) {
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
  const repo = find('.card-footer a');
  if (pkg.url) {
    repo.href = pkg.url;
    repo.title = pkg.url;
    find('.card-footer a span').textContent = pkg.owner || 'Repository';
  } else repo.remove();
  if (pkg.license) find('.license span').textContent = pkg.license;
  else find('.license').remove();
  return el;
}

async function appendBatch() {
  const current = revision;
  const start = results.childElementCount;
  more.hidden = true;
  try {
    const batch = matches.slice(start, start + batchSize);
    const cards = await Promise.all(batch.map(async hit => {
      if (!hit.data) return card(hit);
      // Download excerpts for the displayed results only, not for every hit.
      const fragment = await hit.data();
      return card(byId.get(fragment.meta.pid), fragment);
    }));
    if (current !== revision) return;
    results.append(...cards);
    more.hidden = results.childElementCount >= matches.length;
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

function completions(q, items) {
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
  for (const tag of [...tags].slice(0, 2)) choices.push({ text: tag, detail: 'Tag', tag });
  if (!choices.length) {
    for (const pkg of items.slice(0, 4)) choices.push({ text: pkg.name, detail: pkg.owner || 'Package' });
  }
  return choices;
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
  $('#headline span').textContent = nimony ? 'Nimony' : 'Nim';
  $('#intro').textContent = nimony
    ? 'Nim 3 projects from Nimble and GitHub. Check each README for compatibility.'
    : 'Find libraries and tools for your next project.';
  for (const id of ['all', 'packages-link', 'nimony', 'nimony-link']) {
    const selected = id.startsWith('nimony') === nimony;
    if (selected) $('#' + id).setAttribute('aria-current', 'page');
    else $('#' + id).removeAttribute('aria-current');
  }
  for (const a of document.querySelectorAll('.suggestions a')) {
    a.classList.toggle('selected', a.dataset.tag === tag);
  }
  const quick = quickSearch(q, nimony, tag);
  suggest(typing && q ? completions(q, quick) : []);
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
    matches = quick;
    if (sort.value === 'stars') matches.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
    if (sort.value === 'updated') matches.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    if (sort.value === 'name') matches.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  }
  status.textContent = matches.length === 0 ? 'No packages found. Try a different search or tag.'
    : filtered ? `${number.format(matches.length)} result${matches.length === 1 ? '' : 's'}` : '';
  appendBatch();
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
input.addEventListener('input', () => {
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
  if (!packages.some(pkg => pkg.stars != null)) sort.options[1].textContent = 'Registry order';
  render(document.activeElement === input);
} catch (error) {
  status.textContent = 'Could not load the package index. Reload the page to try again.';
  console.error(error);
}
