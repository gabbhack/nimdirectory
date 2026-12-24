import { searchSymbols } from "./docs-search.js";
import { nimCode } from "./nim-code.js";
import { fullCatalog, symbols } from "./search/catalog.js";
const query = document.querySelector('#docs-query');
const results = document.querySelector('#docs-results');
const status = document.getElementById('docs-status');
const more = document.getElementById('docs-more');
let matches = [], limit = 0;
function show() {
    const slice = matches.slice(limit, limit + 30);
    for (const item of slice) {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = item.url;
        link.textContent = item.id + ' / ' + item.module + ' · ' + item.name;
        row.append(link, nimCode(item.signature));
        results.append(row);
    }
    limit += slice.length;
    more.hidden = limit === matches.length;
    status.textContent = matches.length
        ? 'Showing ' + limit + ' of ' + matches.length + ' matching symbols.'
        : 'No matching symbols.';
}
if (results) {
    const term = new URLSearchParams(location.search).get('q')?.trim();
    if (term) {
        query.value = term;
        status.textContent = 'Searching APIs…';
        try {
            const index = await symbols();
            const [scope] = term.split('::', 1);
            const needsCatalog = term.includes('::') && !index.some((s) => s.id === scope);
            matches = searchSymbols(index, term, needsCatalog ? await fullCatalog() : undefined);
            show();
            more.addEventListener('click', show);
        }
        catch {
            status.textContent = 'API search is unavailable. Browse the modules below.';
        }
    }
}
const play = document.querySelector('#docs-play');
if (play) {
    const { playUrl } = await import("./play.js");
    const url = playUrl(document.getElementById('docs-code').textContent, play.dataset.package === 'std' ? [] : [play.dataset.package], play.dataset.commit, play.dataset.compiler || undefined);
    if (url) {
        play.href = url;
        play.hidden = false;
    }
}
const modules = document.querySelector('#docs-modules');
async function loadModules(modules) {
    const index = modules.querySelector('a');
    if (!index)
        return;
    try {
        const response = await fetch(index.href);
        if (!response.ok)
            return;
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        const list = page.querySelector('.docs-list');
        if (list)
            modules.append(list);
    }
    catch {
        /* The module index link works without the inline list. */
    }
}
modules?.addEventListener('toggle', () => {
    void loadModules(modules);
}, { once: true });
