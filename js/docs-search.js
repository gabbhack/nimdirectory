import { identifier as fold, resolvePackageId } from "./package-id.js";
const kindPrefix = /^(proc|func|type|method|iterator|template|macro|converter|const|let|var|module):(.*)$/i;
export const apiQuery = (text) => text.includes('::') || text.includes('->') || kindPrefix.test(text);
// Rank style-insensitive Nim matches before broader text matches.
// The first character remains significant under Nim's identifier rules.
export function searchSymbols(symbols, text, packages) {
    const [scope, query] = text.includes('::') ? text.split('::', 2) : ['', text];
    const candidates = packages && fold(scope) === 'std' ? [{ id: 'std' }, ...packages] : (packages ?? symbols);
    const packageId = scope && resolvePackageId(scope, candidates);
    const kind = kindPrefix.exec(query);
    const field = kind?.[1].toLowerCase();
    const term = kind?.[2] ?? query;
    const needle = fold(term);
    const arrow = needle.split(/\s*->\s*/);
    const exact = [], partial = [];
    for (const sym of symbols) {
        if (scope && sym.id !== packageId)
            continue;
        if (field && field !== 'module' && sym.kind !== field)
            continue;
        let value = sym.name;
        if (field === 'module') {
            if (!('module' in sym))
                continue;
            value = sym.module;
        }
        if (arrow.length === 2) {
            if (!('signature' in sym))
                continue;
            const signature = fold(sym.signature).match(/\((.*)\)\s*:\s*([^{}]+)/);
            if (signature &&
                signature[2].includes(arrow[1]) &&
                signature[1]
                    .split(/[;,]/)
                    .some((arg) => arg.includes(':') && arg.split(':')[1].split('=')[0].includes(arrow[0])))
                exact.push(sym);
        }
        else if (value[0] === term[0] && fold(value) === needle)
            exact.push(sym);
        else if (fold(value).includes(needle))
            partial.push(sym);
    }
    return exact.concat(partial);
}
