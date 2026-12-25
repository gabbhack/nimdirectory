import { compatibility, nimVersion } from '../discover-search.ts';
import type { SymbolLink } from '../docs-search.ts';
import type { Package } from './catalog.ts';
import type { Hit } from './providers.ts';

const template = document.querySelector<HTMLTemplateElement>('#card')!;
export const number = new Intl.NumberFormat('en');

function snippet(el: HTMLElement, text: string, term: string) {
  if (!el.isConnected) return;
  const selection = getSelection();
  if (selection && !selection.isCollapsed && selection.containsNode(el, true)) {
    document.addEventListener('selectionchange', () => snippet(el, text, term), { once: true });
    return;
  }
  const keepVisible = trackKeyboardFocus();
  // Render only the highlight boundaries, never HTML from the search index.
  const pieces = text.split(/<\/?mark>/);
  el.className = 'excerpt';
  el.replaceChildren();
  for (const [i, piece] of pieces.entries()) {
    const value = piece.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
    if (i % 2 === 0) {
      el.append(value);
      continue;
    }
    // Pagefind marks whole tokens, sometimes including function arguments.
    const at = value.toLowerCase().indexOf(term);
    const mark = document.createElement('mark');
    if (at < 0) {
      mark.textContent = value;
      el.append(mark);
    } else {
      mark.textContent = value.slice(at, at + term.length);
      el.append(value.slice(0, at), mark, value.slice(at + term.length));
    }
  }
  keepVisible?.();
}

interface Options {
  term: string;
  readme: boolean;
  version: string;
  nimony: boolean;
  textHits: Map<Package, Hit>;
}

export function card(pkg: Package, { term, readme, version, nimony, textHits }: Options) {
  const el = template.content.firstElementChild?.cloneNode(true);
  if (!(el instanceof HTMLElement)) throw Error('Invalid package card template');
  el.dataset.package = pkg.id;
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => el.querySelector<T>(selector)!;
  const link = find<HTMLAnchorElement>('.package-link');
  find('h2').textContent = pkg.name;
  link.setAttribute('aria-label', pkg.name);
  link.href = `/pkg/${encodeURIComponent(pkg.id)}.html`;
  find('.version').textContent = pkg.archived ? 'Archived' : pkg.version || '';
  if (pkg.stars == null) find('.stars').remove();
  else {
    find('.stars span').textContent = number.format(pkg.stars);
    find('.stars').setAttribute('aria-label', `${pkg.stars} stars`);
  }
  const description = find('p');
  description.textContent = pkg.description || 'No description available.';
  const matchedTag = pkg.tags.find((tag) => tag.toLowerCase() === term);
  if (matchedTag && !textHits.has(pkg)) {
    const mark = document.createElement('mark');
    mark.textContent = matchedTag;
    description.append(' · #', mark);
  }
  if (readme) link.href = link.getAttribute('href') + '#readme';
  if (nimVersion.test(version)) {
    const badge = find('.compatibility');
    const state = compatibility(pkg, version);
    badge.dataset.status = state;
    badge.textContent = {
      meets: 'Meets declared requirements',
      newer: 'Requires newer Nim',
      outside: 'Outside declared range',
      unknown: 'Unknown requirements',
      nimony: 'Nimony',
    }[state];
    if (pkg.nimRequirement) badge.title = 'Requires Nim ' + pkg.nimRequirement;
  }
  if (document.getElementById('compare-link')) {
    const compare = document.createElement('button');
    compare.type = 'button';
    compare.dataset.compare = pkg.id;
    compare.textContent = 'Compare';
    compare.setAttribute('aria-label', 'Compare ' + pkg.name);
    find('.card-footer').append(compare);
  }
  const tags = find('.tags');
  if (pkg.nimony && !nimony && !nimVersion.test(version)) {
    const badge = document.createElement('a');
    badge.className = 'badge';
    badge.href = '/?nimony=1';
    badge.textContent = 'Nimony';
    tags.append(badge);
  }
  const topics = pkg.tags.filter((tag) => !pkg.nimony || !/^(nimony|nim[ -]?3)$/i.test(tag));
  for (const tag of topics.slice(0, pkg.nimony ? 2 : 3)) {
    const a = document.createElement('a');
    a.className = 'tag';
    a.textContent = tag;
    a.dataset.tag = tag;
    a.href = '/?tag=' + encodeURIComponent(tag);
    tags.append(a);
  }
  const repo = find<HTMLAnchorElement>('.repo');
  if (pkg.url) {
    repo.href = pkg.url;
    repo.title = pkg.url;
    find('.repo span').textContent = pkg.owner || 'Repository';
  } else repo.remove();
  find('.license').textContent = pkg.license || '';
  if (pkg.updated) {
    const date = find<HTMLTimeElement>('time');
    date.textContent = date.dateTime = pkg.updated;
    date.title = `Last commit: ${pkg.updated}`;
  } else find('time').remove();
  return el;
}

export function addSymbol(row: HTMLElement, symbol: SymbolLink) {
  if (row.querySelector('.api-link')) return;
  const api = document.createElement('a');
  api.className = 'api-link';
  api.textContent = symbol.kind + ' ' + symbol.name;
  api.href = symbol.url;
  row.querySelector('.card-footer')!.prepend(api);
}

// Do not pull the user back to a link they have scrolled away from.
export function trackKeyboardFocus() {
  const active = document.activeElement;
  if (!active?.matches('.card :focus-visible')) return;
  const before = active.getBoundingClientRect();
  const limit = document.querySelector('#compare-tray:not([hidden])')?.getBoundingClientRect().top ?? innerHeight;
  if (before.top < 0 || before.bottom > limit) return;
  return () => {
    const { top, bottom } = active.getBoundingClientRect();
    if (top < 0) scrollBy(0, Math.floor(top));
    else if (bottom > limit) scrollBy(0, Math.ceil(bottom - limit));
  };
}

// Paint links immediately. Only fetch excerpts for the first few suggestions
// and rows that are in or near the viewport. Never hold up a whole batch for
// the slowest README, or update results that belong to an older query.
const pending = new WeakMap<Element, () => void>();
export const visible = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      visible.unobserve(target);
      pending.get(target)?.();
      pending.delete(target);
    }
  },
  { rootMargin: '250px' },
);

// A focused card can survive multiple paints of the same query, even mid-request.
const requested = new WeakSet<HTMLElement>();
export async function excerpt(row: HTMLElement, pkg: Package, hit: Hit, term: string) {
  if (requested.has(row)) return;
  requested.add(row);
  try {
    const fragment = await hit.data();
    if (!row.isConnected || fragment.meta.pid !== pkg.id) return;
    if (fragment.excerpt) {
      snippet(row.querySelector('p')!, fragment.excerpt, term);
      const anchor = fragment.sub_results?.[0]?.url.split('#')[1];
      if (anchor?.startsWith('readme-')) {
        const link = row.querySelector<HTMLAnchorElement>('.package-link')!;
        link.href = link.getAttribute('href')!.split('#')[0] + '#' + anchor;
      }
    }
    return fragment;
  } catch (error) {
    requested.delete(row);
    console.warn('Could not load excerpt for', pkg.name, error);
  }
}

export function deferExcerpt(row: HTMLElement, load: () => void) {
  pending.set(row, load);
  visible.observe(row);
}
