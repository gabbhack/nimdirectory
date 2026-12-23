import { autocomplete } from './autocomplete.js';

const $ = selector => document.querySelector(selector);
const input = $('#search');
const sort = $('#sort');
const status = $('#status');
const results = $('#results');
const more = $('#more');
const activeTag = $('#active-tag');
const batchSize = 24;
const number = new Intl.NumberFormat('en');
let packages, fuse, matches, params, timer, hitMapRequest;
let initialRequest, catalogRequest;
// A cancelled search can populate the cache while matches still holds the first page.
let showingInitial = false;
let textHits = new Map();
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
  el.replaceChildren();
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

function card(pkg) {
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
  find('p').textContent = pkg.description || 'No description available.';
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

// Paint links immediately. Only fetch excerpts for the first few suggestions
// and rows that are in or near the viewport. Never hold up a whole batch for
// the slowest README, or update results that belong to an older query.
const pending = new WeakMap();
const visible = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    visible.unobserve(target);
    pending.get(target)?.();
    pending.delete(target);
  }
}, { rootMargin: '250px' });

async function appendBatch(size = batchSize) {
  const current = revision;
  const start = results.childElementCount;
  const batch = matches.slice(start, start + size);
  const term = input.value.trim().toLowerCase();
  const first = [];
  const cards = batch.map((pkg, i) => {
    const row = card(pkg);
    const hit = textHits.get(pkg);
    if (!hit || pkg.name.toLowerCase().startsWith(term)) return row;
    async function excerpt() {
      if (current !== revision) return;
      try {
        const fragment = await hit.data();
        if (current !== revision || fragment.meta.pid !== pkg.id) return;
        if (fragment.excerpt) {
          snippet(row.querySelector('p'), fragment.excerpt);
          const anchor = fragment.sub_results?.[0]?.url.split('#')[1];
          if (anchor?.startsWith('readme-')) {
            const link = row.querySelector('.package-link');
            link.href = link.getAttribute('href') + '#' + anchor;
          }
        }
        return fragment;
      } catch (error) {
        console.warn('Could not load excerpt for', pkg.name, error);
      }
    }
    if (start === 0 && i < 5) first.push(excerpt());
    else {
      pending.set(row, excerpt);
      visible.observe(row);
    }
    return row;
  });
  results.append(...cards);
  more.hidden = results.childElementCount >= matches.length;
  return (await Promise.all(first)).filter(Boolean);
}

// The catalogue and Pagefind may come from different deployments. Derive the
// same key as the generator from the actual IDs, independent of JSON order.
async function indexPackages(pagefind) {
  const byId = new Map(packages.map(pkg => [pkg.id, pkg]));
  const ids = [...byId.keys()].sort();
  const bytes = new TextEncoder().encode(ids.join('\n'));
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const catalogId = Array.from(digest, b => b.toString(16).padStart(2, '0')).join('');
  // Fetch only Pagefind IDs in canonical order, not thousands of excerpts.
  const all = await pagefind.search(null, { sort: { catalog: 'asc' }, filters: { catalogId } });
  if (ids.length !== packages.length || all.results.length !== ids.length ||
      all.filters.catalogId?.[catalogId] !== ids.length) throw new Error('Search index out of sync');
  return new Map(all.results.map((hit, i) => [hit.id, byId.get(ids[i])]));
}

async function textSearch(q) {
  const pagefind = await import('/pagefind/pagefind.js');
  hitMapRequest ??= indexPackages(pagefind);
  const byHit = await hitMapRequest;
  const { results } = await pagefind.search(q);
  const hits = new Map();
  for (const hit of results) {
    const pkg = byHit.get(hit.id);
    if (!pkg) throw new Error('Unknown package in search index');
    hits.set(pkg, hit);
  }
  return hits;
}

function ranked(q, metadata, hits) {
  const term = q.toLowerCase();
  const exact = [], prefix = [];
  for (const pkg of metadata) {
    const name = pkg.name.toLowerCase();
    if (name === term || pkg.aliases?.some(a => a.toLowerCase() === term)) exact.push(pkg);
    else if (name.startsWith(term)) prefix.push(pkg);
  }
  // Keep the rank within each group. Both engines reference the same package
  // objects, so same-name projects stay distinct while duplicate hits disappear.
  return [...new Set([...exact, ...prefix, ...hits.keys(), ...metadata])];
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
        terms.set(word.toLowerCase(), { text: q.slice(0, -prefix.length) + word, detail: 'In text' });
        if (terms.size === 3) return [...terms.values()];
      }
    }
  }
  return [...terms.values()];
}

function completions(q, items, fragments) {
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
  for (const choice of readmeTerms(q, fragments || [])) {
    if (!names.has(choice.text.toLowerCase())) choices.push(choice);
  }
  for (const tag of [...tags].slice(0, 2)) choices.push({ text: tag, detail: 'Tag', tag });
  if (!choices.length && fragments?.length === 0) {
    for (const pkg of items.slice(0, 4)) choices.push({ text: pkg.name, detail: pkg.owner || 'Package' });
  }
  return choices.slice(0, 8);
}

async function load(file) {
  const response = await fetch('/js/' + file + '.json');
  if (!response.ok) throw new Error(response.statusText);
  return response.json();
}

async function fullCatalog() {
  catalogRequest ??= load('packages');
  packages = await catalogRequest;
  return packages;
}

async function render(typing = false) {
  const current = ++revision;
  const q = input.value.trim();
  const nimony = params.get('nimony') === '1';
  const tag = params.get('tag');
  const filtered = Boolean(q || tag);
  const order = params.get('sort');
  sort.options[0].disabled = !q;
  sort.value = ['name', 'stars', 'updated'].includes(order) ? order : q ? 'relevance' : 'stars';
  $('#nimony-note').hidden = !nimony;
  const highlights = $('#highlights');
  if (highlights) highlights.hidden = !!(q || tag || nimony || sort.value !== 'stars');
  document.documentElement.classList.remove('filtered');
  for (const id of ['all', 'nimony']) {
    if ((id === 'nimony') === nimony) $('#' + id).setAttribute('aria-current', 'page');
    else $('#' + id).removeAttribute('aria-current');
  }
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
  visible.disconnect();
  results.replaceChildren();
  try {
    if (!packages && !filtered && sort.value === 'stars') {
      initialRequest ??= load('initial');
      const page = await initialRequest;
      if (current !== revision) return;
      const group = nimony ? 'nimony' : 'all';
      matches = page[group];
      showingInitial = true;
      textHits.clear();
      status.textContent = '';
      appendBatch();
      return;
    }
    const [, library] = await Promise.all([fullCatalog(), q && !fuse ? import('./fuse.js') : null]);
    if (current !== revision) return;
    if (library) {
      const Fuse = library.default;
      fuse = new Fuse(packages, {
        keys: [
          { name: 'name', weight: 5 }, { name: 'aliases', weight: 4 }, { name: 'tags', weight: 3 },
          { name: 'owner', weight: 2 }, { name: 'author', weight: 2 }, { name: 'description', weight: 1 },
        ],
        threshold: 0.3, ignoreLocation: true,
      });
    }
  } catch (error) {
    if (current !== revision) return;
    status.textContent = 'Could not load packages. Reload the page to try again.';
    console.error(error);
    return;
  }
  showingInitial = false;
  const include = pkg => (!nimony || pkg.nimony) &&
    (!tag || pkg.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
  textHits = new Map();
  let unavailable = false;
  if (q) {
    const searching = textSearch(q);
    const metadata = fuse.search(q).map(hit => hit.item).filter(include);
    if (typing && showSuggestions) suggest(completions(q, metadata));
    status.textContent = 'Searching packages and READMEs…';
    try {
      const hits = await searching;
      if (current !== revision) return;
      textHits = hits;
    } catch (error) {
      if (current !== revision) return;
      console.warn('Full-text search unavailable', error);
      unavailable = true;
    }
    matches = ranked(q, metadata, textHits).filter(include);
  } else {
    matches = packages.filter(include);
  }
  if (sort.value === 'stars') matches.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
  if (sort.value === 'updated') matches.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
  if (sort.value === 'name') matches.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  status.textContent = matches.length === 0 ? 'No packages found. Try a different search or tag.'
    : filtered ? `${number.format(matches.length)} result${matches.length === 1 ? '' : 's'}` : '';
  if (unavailable) status.textContent += ' · README search unavailable. Showing package metadata only.';
  const fragments = await appendBatch();
  if (q && typing && showSuggestions && current === revision && !input.hasAttribute('aria-activedescendant')) {
    suggest(completions(q, matches, fragments));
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
  // Old shared URLs used ?full=1 to opt into README search.
  params.delete('full');
  render();
}

restore();
addEventListener('popstate', restore);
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
more.addEventListener('click', async () => {
  const current = revision;
  let size = batchSize;
  if (showingInitial) {
    more.disabled = true;
    try {
      const all = await fullCatalog();
      if (current !== revision) return;
      const rows = all.filter(pkg => params.get('nimony') !== '1' || pkg.nimony);
      rows.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
      // Even if membership is unchanged, today's star order can displace an
      // item across the page boundary. Repaint the prefix before appending.
      const shown = results.childElementCount;
      if (JSON.stringify(matches.slice(0, shown)) !== JSON.stringify(rows.slice(0, shown))) {
        results.replaceChildren();
        size += shown;
      }
      matches = rows;
      showingInitial = false;
    } catch (error) {
      if (current === revision) status.textContent = 'Could not load more packages. Reload the page to try again.';
      return;
    } finally { more.disabled = false; }
  }
  appendBatch(size);
});
