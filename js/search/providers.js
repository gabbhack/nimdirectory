var __rewriteRelativeImportExtension = (this && this.__rewriteRelativeImportExtension) || function (path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
        });
    }
    return path;
};
import { examples, symbolLinks, symbols } from "./catalog.js";
import { apiQuery, searchSymbols } from "../docs-search.js";
import { searchExamples } from "../discover-examples.js";
import { rankPackages } from "../discover-search.js";
let hitMapRequest;
let fuse;
async function metadata(q, packages) {
    if (!fuse) {
        const { default: Fuse } = await import('../fuse.js');
        fuse ??= new Fuse(packages, {
            keys: [
                { name: 'name', weight: 5 },
                { name: 'aliases', weight: 4 },
                { name: 'tags', weight: 3 },
                { name: 'owner', weight: 2 },
                { name: 'author', weight: 2 },
                { name: 'description', weight: 1 },
            ],
            threshold: 0.3,
            ignoreLocation: true,
        });
    }
    return fuse.search(q).map((hit) => hit.item);
}
// The catalogue and Pagefind may come from different deployments. Derive the
// same key as the generator from the actual IDs, independent of JSON order.
async function indexPackages(pagefind, packages) {
    const byId = new Map(packages.map((p) => [p.id, p]));
    const ids = [...byId.keys()].sort();
    const bytes = new TextEncoder().encode(ids.join('\n'));
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    const catalogId = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
    // Fetch only Pagefind IDs in canonical order, not thousands of excerpts.
    const all = await pagefind.search(null, { sort: { catalog: 'asc' }, filters: { catalogId } });
    if (ids.length !== packages.length ||
        all.results.length !== ids.length ||
        all.filters.catalogId?.[catalogId] !== ids.length)
        throw new Error('Search index out of sync');
    return new Map(all.results.map((hit, i) => [hit.id, byId.get(ids[i])]));
}
async function textSearch(q, packages) {
    const url = '/pagefind/pagefind.js';
    const pagefind = await import(__rewriteRelativeImportExtension(url));
    hitMapRequest ??= indexPackages(pagefind, packages);
    const byHit = await hitMapRequest;
    const { results } = await pagefind.search(q);
    const hits = new Map();
    for (const hit of results) {
        const pkg = byHit.get(hit.id);
        if (!pkg)
            throw new Error('Unknown package in search index');
        hits.set(pkg, hit);
    }
    return hits;
}
// Notify the current query after each independent provider, including a failure.
export async function search(packages, query, view, current, paint) {
    const { text: q, include, filtered } = query;
    const available = packages.filter(include);
    const allowed = new Map(available.map((p) => [p.id, p]));
    const result = {
        packages: q ? rankPackages(q, available) : available,
        readme: q ? [] : available.filter((p) => p.readme),
        textHits: new Map(),
        warnings: [],
    };
    paint(result, !!q || view === 'api' || view === 'examples');
    let fuzzy = [];
    const tasks = [];
    let pending = 0;
    async function request(label, run) {
        pending++;
        try {
            await run();
        }
        catch (error) {
            console.warn(label, error);
            result.warnings.push(label);
        }
        if (!current())
            return;
        pending--;
        if (q && view === 'packages') {
            result.packages = rankPackages(q, available, fuzzy, (result.api ?? result.links)?.map((s) => allowed.get(s.id)), result.readme);
        }
        paint(result, pending > 0);
    }
    function requestApi() {
        return request('API search unavailable', async () => {
            if (view === 'packages' && !apiQuery(q)) {
                const index = await symbolLinks();
                if (current())
                    result.links = searchSymbols(index, q);
                return;
            }
            const index = await symbols();
            if (current())
                result.api = searchSymbols(index, q, packages).filter((s) => allowed.has(s.id) || (!filtered && s.id === 'std'));
        });
    }
    if (view === 'examples') {
        tasks.push(request('Example search unavailable', async () => {
            const index = await examples();
            if (current())
                result.examples = searchExamples(index, { q }).filter((row) => allowed.has(row.package));
        }));
    }
    else if (view === 'api')
        tasks.push(requestApi());
    else if (q) {
        if (view === 'packages') {
            tasks.push(request('Fuzzy search unavailable', async () => {
                fuzzy = (await metadata(q, packages)).filter(include);
            }));
            tasks.push(requestApi());
        }
        tasks.push(request('README search unavailable', async () => {
            const hits = await textSearch(q, packages);
            result.textHits = new Map([...hits].filter(([p]) => p.readme && allowed.has(p.id)));
            result.readme = [...result.textHits.keys()];
        }));
    }
    await Promise.all(tasks);
}
