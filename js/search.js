import { autocomplete } from "./autocomplete.js";
import { nimVersion, parseQuery } from "./discover-search.js";
import { fullCatalog, initialCatalog } from "./search/catalog.js";
import { search } from "./search/providers.js";
import { card, deferExcerpt, excerpt, number, visible } from "./search/render.js";
import { completions } from "./search/suggestions.js";
const $ = (selector) => document.querySelector(selector);
const input = $('#search');
const sort = $('#sort');
const status = $('#status');
const results = $('#results');
const more = $('#more');
const activeTag = $('#active-tag');
const filters = $('#filters');
const fields = [...filters.querySelectorAll('input[name], select[name]')];
const version = $('#nim-version');
const compatible = $('#compatible');
const tabs = $('#result-types');
const labels = { packages: 'Packages', api: 'API', examples: 'Examples', readme: 'README' };
const batchSize = 24;
let packages;
let byId;
let discover;
let matches = [];
let params, timer;
let view, term;
const apiHits = new Map();
let textHits = new Map();
let showingInitial = false;
let revision = 0;
let showSuggestions = false;
async function appendBatch(size = batchSize, repaint = false) {
    const focused = repaint && document.activeElement?.closest('.card');
    const start = repaint ? 0 : results.childElementCount;
    if (repaint) {
        visible.disconnect();
        size = Math.max(size, results.childElementCount);
        if (focused)
            size = Math.max(size, 1 + matches.findIndex((p) => p.id === focused.dataset.package));
        for (const row of results.querySelectorAll(':scope > *'))
            if (row !== focused)
                row.remove();
    }
    const first = [];
    const cards = matches.slice(start, start + size).map((pkg, i) => {
        if ('code' in pkg)
            return discover.exampleCard(pkg, byId.get(pkg.package));
        if ('signature' in pkg)
            return discover.symbolCard(pkg);
        if (focused && focused.dataset.package === pkg.id)
            return focused;
        const row = card(pkg, {
            term,
            readme: view === 'readme',
            version: version.value,
            nimony: params.get('nimony') === '1',
            textHits,
            apiHits,
        });
        const hit = textHits.get(pkg);
        if (hit && !(view === 'packages' && pkg.name.toLowerCase().startsWith(term))) {
            const query = term;
            const load = () => excerpt(row, pkg, hit, query);
            if (start === 0 && i < 5)
                first.push(load());
            else
                deferExcerpt(row, () => {
                    void load();
                });
        }
        return row;
    });
    // Moving the focused link out of the DOM would reset keyboard navigation.
    if (focused && cards.includes(focused)) {
        const index = cards.indexOf(focused);
        focused.before(...cards.slice(0, index));
        focused.after(...cards.slice(index + 1));
    }
    else {
        if (focused)
            focused.remove();
        results.append(...cards);
    }
    more.hidden = results.childElementCount >= matches.length;
    return (await Promise.all(first)).filter((f) => f != null);
}
const suggest = autocomplete(input, (option) => {
    input.value = option.tag ? '' : option.text;
    update({ tag: option.tag || params.get('tag') });
});
function isView(value) {
    return value != null && Object.hasOwn(labels, value);
}
function typeLinks(counts) {
    tabs.hidden = false;
    for (const a of tabs.querySelectorAll('a')) {
        const type = a.dataset.view;
        if (!isView(type))
            continue;
        const url = new URLSearchParams(params);
        if (type === 'packages')
            url.delete('view');
        else
            url.set('view', type);
        a.href = url.size ? '/?' + url : '/';
        const count = counts[type];
        a.querySelector('span').textContent = count == null ? '' : '(' + number.format(count) + ')';
        if (type === view)
            a.setAttribute('aria-current', 'page');
        else
            a.removeAttribute('aria-current');
    }
}
async function render(typing = false) {
    const current = ++revision;
    const raw = input.value.trim();
    const query = parseQuery(raw, params);
    const q = query.text;
    term = q.toLowerCase();
    const requested = params.get('view');
    view = isView(requested) ? requested : 'packages';
    const suggestNow = typing && raw === q && view !== 'api' && view !== 'examples';
    results.setAttribute('aria-label', labels[view]);
    more.textContent = 'Show more ' + (view === 'api' ? 'symbols' : labels[view].toLowerCase());
    tabs.hidden = true;
    sort.parentElement.hidden = view === 'api' || view === 'examples';
    let active = 0;
    for (const field of fields) {
        const value = params.get(field.name);
        if (field instanceof HTMLInputElement && field.type === 'checkbox')
            field.checked = value === '1';
        else
            field.value = value || '';
        if (value && field.name !== 'nimony')
            active++;
    }
    $('#filter-count').textContent = active ? ' (' + active + ')' : '';
    compatible.checked = params.has('nim');
    $('#version-filter').hidden = !nimVersion.test(version.value);
    $('#version-hint').hidden = !version.value;
    const nimony = params.get('nimony') === '1';
    const tag = params.get('tag');
    const filtered = Boolean(raw || query.extraFilters || view !== 'packages');
    const order = params.get('sort') || '';
    sort.options[0].disabled = !q;
    sort.value = ['name', 'stars', 'updated'].includes(order) ? order : q ? 'relevance' : 'stars';
    $('#nimony-note').hidden = !nimony;
    const highlights = $('#highlights');
    if (highlights)
        highlights.hidden = filtered || nimony || sort.value !== 'stars';
    document.documentElement.classList.remove('filtered');
    for (const id of ['all', 'nimony']) {
        if ((id === 'nimony') === nimony)
            $('#' + id).setAttribute('aria-current', 'page');
        else
            $('#' + id).removeAttribute('aria-current');
    }
    for (const a of document.querySelectorAll('.suggestions a')) {
        const topic = (nimony ? a.dataset.nimony : a.dataset.nim);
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
    status.textContent = 'Searching…';
    showingInitial = false;
    apiHits.clear();
    textHits.clear();
    const valid = () => current === revision;
    try {
        if (!packages && !filtered && sort.value === 'stars') {
            const page = await initialCatalog();
            if (!valid())
                return;
            matches = page[nimony ? 'nimony' : 'all'];
            showingInitial = true;
            status.textContent = '';
            await appendBatch();
            return;
        }
        packages = await fullCatalog();
        byId ??= new Map(packages.map((p) => [p.id, p]));
        if (!valid())
            return;
        if (view === 'api' || view === 'examples')
            discover ??= await import("./discover.js");
        if (!valid())
            return;
        let paint = 0;
        await search(packages, query, view, valid, (result, pending) => {
            const frame = ++paint;
            const { readme, api, examples, warnings } = result;
            let rows = result.packages;
            textHits = result.textHits;
            for (const sym of api ?? result.links ?? [])
                if (!apiHits.has(sym.id))
                    apiHits.set(sym.id, sym);
            if (filtered) {
                const counts = (key) => q ? undefined : rows.reduce((sum, p) => sum + (p[key] || 0), 0);
                typeLinks({
                    packages: !q || view === 'packages' ? rows.length : undefined,
                    readme: !q || (!pending && (view === 'readme' || view === 'packages')) ? readme.length : undefined,
                    examples: examples?.length ?? counts('examples'),
                    api: api?.length ??
                        (!q && !query.filtered && tabs.dataset.symbols ? Number(tabs.dataset.symbols) : counts('symbols')),
                });
            }
            if (view === 'readme')
                rows = readme;
            if (sort.value === 'stars')
                rows.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
            if (sort.value === 'updated')
                rows.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
            if (sort.value === 'name')
                rows.sort((a, b) => a.name.localeCompare(b.name, 'en'));
            matches = view === 'api' ? api || [] : view === 'examples' ? examples || [] : rows;
            status.textContent = pending
                ? 'Searching…'
                : !matches.length
                    ? 'No ' +
                        (view === 'api' ? 'API symbols' : labels[view].toLowerCase()) +
                        ' found. Try a different search or tag.'
                    : filtered
                        ? number.format(matches.length) + ' result' + (matches.length === 1 ? '' : 's')
                        : '';
            if (warnings.length)
                status.textContent += ' · ' + warnings.join(' · ');
            const fragments = appendBatch(batchSize, true);
            const canSuggest = () => q &&
                suggestNow &&
                showSuggestions &&
                valid() &&
                frame === paint &&
                !input.hasAttribute('aria-activedescendant');
            const suggesting = canSuggest();
            if (suggesting)
                suggest(completions(q, rows));
            fragments
                .then((items) => {
                if (suggesting && canSuggest())
                    suggest(completions(q, rows, items));
            })
                .catch(console.error);
        });
    }
    catch (error) {
        if (!valid())
            return;
        status.textContent = 'Could not load packages. Reload the page to try again.';
        console.error(error);
    }
}
function update(changes, typing = false) {
    clearTimeout(timer);
    for (const [key, value] of Object.entries({ q: input.value.trim(), ...changes })) {
        if (value)
            params.set(key, value);
        else
            params.delete(key);
    }
    const url = params.size ? `/?${params}` : '/';
    if (location.pathname + location.search !== url) {
        history[typing ? 'replaceState' : 'pushState'](null, '', url);
    }
    render(typing).catch(console.error);
}
function restore() {
    clearTimeout(timer);
    params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    const legacyMinimum = params.get('minDependencies');
    if (legacyMinimum && !params.has('minDeclaredDirect')) {
        params.set('minDeclaredDirect', legacyMinimum);
        params.delete('minDependencies');
    }
    // Old shared URLs used ?full=1 to opt into README search.
    params.delete('full');
    version.value = params.get('nim') || '';
    if (!version.value) {
        try {
            version.value = localStorage.getItem('nimVersion') || '';
        }
        catch {
            /* Optional storage. */
        }
    }
    render().catch(console.error);
}
restore();
addEventListener('popstate', restore);
input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape')
        showSuggestions = false;
});
input.addEventListener('blur', () => {
    showSuggestions = false;
});
input.addEventListener('input', () => {
    showSuggestions = true;
    ++revision;
    suggest([]);
    clearTimeout(timer);
    timer = setTimeout(() => update({}, true), 130);
});
input.form.addEventListener('submit', (event) => {
    event.preventDefault();
    update({});
});
document.addEventListener('keydown', (event) => {
    if (event.key === '/' &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey &&
        event.target instanceof Element &&
        !event.target.matches('input, textarea, select, [contenteditable]')) {
        event.preventDefault();
        input.focus();
    }
});
document.addEventListener('click', (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
    if (!(event.target instanceof Element))
        return;
    const a = event.target.closest('a[data-tag], #all, #nimony, a[data-view]');
    if (!a)
        return;
    event.preventDefault();
    if (a.dataset.view)
        update({ view: a.dataset.view === 'packages' ? '' : a.dataset.view });
    else if (a.dataset.tag) {
        update({ tag: params.get('tag') === a.dataset.tag ? '' : a.dataset.tag });
        if (results.contains(a) || !a.isConnected)
            $('.toolbar').scrollIntoView();
    }
    else
        update({ nimony: a.id === 'nimony' ? '1' : '' });
});
activeTag.addEventListener('click', () => update({ tag: '' }));
$('#clear').addEventListener('click', () => {
    input.value = '';
    const collection = params.get('nimony'), order = params.get('sort');
    params = new URLSearchParams();
    update({ nimony: collection, sort: order });
    input.focus();
});
filters.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(filters);
    update(Object.fromEntries(fields.map((f) => {
        const value = data.get(f.name);
        return [f.name, typeof value === 'string' ? value.trim() : undefined];
    })));
    $('#filter-panel').open = false;
});
filters.addEventListener('reset', (event) => {
    event.preventDefault();
    update(Object.fromEntries(fields.map((f) => [f.name, ''])));
});
version.addEventListener('keydown', (event) => {
    if (event.key === 'Enter')
        version.blur();
});
version.addEventListener('change', () => {
    version.value = version.value.trim();
    const valid = !version.value || nimVersion.test(version.value);
    version.setCustomValidity(valid ? '' : 'Enter a Nim version such as 2.4.4.');
    if (!version.reportValidity())
        return;
    try {
        localStorage.setItem('nimVersion', version.value);
    }
    catch {
        /* Optional storage. */
    }
    update({ nim: compatible.checked ? version.value : '' });
});
compatible.addEventListener('change', () => update({ nim: compatible.checked ? version.value : '' }));
sort.addEventListener('change', () => update({ sort: sort.value === 'relevance' ? '' : sort.value }));
async function loadMore() {
    const current = revision;
    let size = batchSize;
    if (showingInitial) {
        more.disabled = true;
        try {
            const all = await fullCatalog();
            packages = all;
            if (current !== revision)
                return;
            const rows = all.filter((pkg) => params.get('nimony') !== '1' || pkg.nimony);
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
        }
        catch {
            if (current === revision)
                status.textContent = 'Could not load more packages. Reload the page to try again.';
            return;
        }
        finally {
            more.disabled = false;
        }
    }
    await appendBatch(size);
}
more.addEventListener('click', () => {
    loadMore().catch(console.error);
});
