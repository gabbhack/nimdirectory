import { identifier } from "./package-id.js";
const lower = (value) => (value || '').toLowerCase();
export const nimVersion = /^\d{1,6}(?:\.\d{1,6}){0,2}$/;
function compare(a, b) {
    const x = a.split('.'), y = b.split('.');
    for (let i = 0; i < 3; i++) {
        const diff = (Number(x[i]) || 0) - (Number(y[i]) || 0);
        if (diff)
            return diff;
    }
    return 0;
}
function satisfies(diff, op) {
    switch (op) {
        case '<':
            return diff < 0;
        case '>':
            return diff > 0;
        case '<=':
            return diff <= 0;
        case '>=':
            return diff >= 0;
        default:
            return diff === 0;
    }
}
// A declaration is only evidence about the manifest. Never infer a successful build.
export function compatibility(pkg, version) {
    if (pkg.nimony)
        return 'nimony';
    if (!nimVersion.test(version) || !pkg.nimRequirement)
        return 'unknown';
    let status = 'meets';
    for (const part of pkg.nimRequirement.split('&')) {
        const match = /^(>=?|<=?|==?|\^=|~=)?\s*(\d{1,6}(?:\.\d{1,6}){0,2})$/.exec(part.trim());
        if (!match)
            return 'unknown';
        const [, op, target] = match;
        const diff = compare(version, target);
        if (op === '^=' || op === '~=') {
            const prefix = target.split('.').map(Number);
            const pivot = op === '~=' ? Math.min(1, prefix.length - 1) : prefix.findIndex((n) => n !== 0);
            if (pivot < 0)
                return 'unknown';
            prefix[pivot]++;
            if (diff < 0)
                status = 'newer';
            else if (compare(version, prefix.slice(0, pivot + 1).join('.')) >= 0)
                status = 'outside';
        }
        else if (!satisfies(diff, op)) {
            status = diff <= 0 && !op?.startsWith('<') ? 'newer' : 'outside';
        }
    }
    return status;
}
function numeric(value, date) {
    const match = /^(>=?|<=?|==?)?(.+)$/.exec(value);
    if (!match || !(date ? /^\d{4}(-\d\d){0,2}$/ : /^\d+$/).test(match[2]))
        return () => false;
    const [, op, target] = match;
    return (n) => n != null &&
        satisfies(typeof n === 'string' ? n.slice(0, target.length).localeCompare(target) : n - Number(target), op);
}
function filter(key, value) {
    const v = lower(value);
    switch (key) {
        case 'tag':
            return (p) => p.tags.some((t) => lower(t) === v);
        case 'owner':
        case 'license':
        case 'kind':
        case 'host':
            return (p) => lower(p[key]) === v;
        case 'author':
            return (p) => lower(p.author).includes(v);
        case 'platform':
            return (p) => !!p.platforms?.some((t) => lower(t) === v);
        case 'depends':
            return (p) => !!p.depends?.some((d) => identifier(d) === identifier(v));
        case 'is':
            return (p) => (v === 'archived' || v === 'nimony') && !!p[v];
        case 'has':
            return (p) => (v === 'docs' || v === 'examples' || v === 'releases' || v === 'readme') && !!p[v];
        case 'nim':
            return (p) => compatibility(p, v) === 'meets';
        case 'declareddirect':
        case 'resolveddirect':
        case 'unresolveddirect': {
            const field = key === 'declareddirect'
                ? 'declaredDirect'
                : key === 'unresolveddirect'
                    ? 'unresolvedDirect'
                    : 'resolvedDirect';
            const test = numeric(v, false);
            return (p) => test(p[field]);
        }
        case 'stars':
        case 'updated':
        case 'dependencies':
        case 'dependents': {
            const test = numeric(v, key === 'updated');
            return (p) => test(p[key]);
        }
    }
}
// Keep free text separate so neither Fuse nor Pagefind sees filter operators.
export function parseQuery(q, params = new URLSearchParams()) {
    const checks = [];
    const text = q
        .replace(/(^|\s)(\w+):(?:"([^"]+)"|([^\s:][^\s]*))/g, (token, space, key, quoted, value) => {
        const check = filter(lower(key), quoted || value);
        if (!check)
            return token;
        checks.push(check);
        return space;
    })
        .trim()
        .replace(/\s+/g, ' ');
    for (const [key, value] of params) {
        if (!value || (key === 'nimony' && value !== '1'))
            continue;
        if (key === 'tags') {
            for (const tag of value
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean))
                checks.push(filter('tag', tag));
        }
        else if ([
            'minStars',
            'minDependencies',
            'minDependents',
            'minDeclaredDirect',
            'minResolvedDirect',
            'minUnresolvedDirect',
            'since',
        ].includes(key)) {
            checks.push(filter(key === 'since' ? 'updated' : lower(key.slice(3)), '>=' + value));
        }
        else if (key === 'docs' || key === 'examples' || key === 'releases' || key === 'archived' || key === 'nimony') {
            checks.push((p) => Boolean(p[key]) === (value === '1'));
        }
        else {
            const check = filter(lower(key), value);
            if (check)
                checks.push(check);
        }
    }
    return {
        text,
        filtered: checks.length > 0,
        extraFilters: checks.length > Number(params.get('nimony') === '1'),
        include: (pkg) => checks.every((check) => check(pkg)),
    };
}
export function rankPackages(text, packages, fuzzy = [], api = [], readme = []) {
    const term = lower(text);
    const words = term.split(/\s+/);
    const exact = identifier(term);
    const groups = new Map();
    function add(p, rank) {
        if (!p || groups.has(p))
            return;
        groups.set(p, rank + (p.archived ? (rank < 2 ? 0.5 : 2) : 0));
    }
    for (const p of packages) {
        const tags = p.tags.map(lower);
        if (p.id === text)
            add(p, -2);
        else if (p.aliases?.includes(text))
            add(p, -1);
        else if (identifier(p.name) === exact)
            add(p, 0);
        else if (p.aliases?.some((a) => identifier(a) === exact))
            add(p, 1);
        else if (tags.includes(term) || words.every((w) => tags.includes(w)))
            add(p, 2);
        else if (lower(p.license) === term || p.depends?.some((d) => identifier(d) === exact))
            add(p, 4);
        else {
            const fields = [p.name, p.description, ...tags, p.owner, p.author].map(lower).join(' ');
            if (words.every((w) => fields.includes(w))) {
                const tokens = fields.split(/[^\p{L}\p{N}]+/u);
                add(p, words.every((w) => tokens.includes(w)) ? 3 : 4);
            }
        }
    }
    for (const p of api)
        add(p, 5);
    for (const p of readme)
        add(p, 6);
    for (const p of fuzzy)
        add(p, 7);
    return [...groups.keys()].sort((a, b) => groups.get(a) - groups.get(b) || (groups.get(a) < 5 ? (b.stars ?? -1) - (a.stars ?? -1) : 0));
}
export { searchSymbols } from "./docs-search.js";
