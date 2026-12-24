// Pagefind highlights whole tokens (e.g. `drawText(x,`). Complete just the
// identifier, keeping the earlier words of a multi-word query intact.
function readmeTerms(q, fragments) {
    const prefix = q.match(/[\p{L}\d_]+$/u)?.[0].toLowerCase();
    if (!prefix)
        return [];
    const terms = new Map();
    for (const fragment of fragments) {
        for (const [, token] of fragment.excerpt.matchAll(/<mark>(.*?)<\/mark>/gu)) {
            for (const word of token.match(/[\p{L}\d_]+/gu) || []) {
                if (word.length <= prefix.length || word.length > 64 || !word.toLowerCase().startsWith(prefix))
                    continue;
                terms.set(word.toLowerCase(), { text: q.slice(0, -prefix.length) + word, detail: 'In text' });
                if (terms.size === 3)
                    return [...terms.values()];
            }
        }
    }
    return [...terms.values()];
}
export function completions(q, items, fragments) {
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
            if (tag.toLowerCase().startsWith(term))
                tags.add(tag.toLowerCase());
        }
        if (names.size >= 5 && tags.size >= 2)
            break;
    }
    for (const choice of readmeTerms(q, fragments || [])) {
        if (!names.has(choice.text.toLowerCase()))
            choices.push(choice);
    }
    for (const tag of [...tags].slice(0, 2))
        choices.push({ text: tag, detail: 'Tag', tag });
    if (!choices.length && fragments?.length === 0) {
        for (const pkg of items.slice(0, 4))
            choices.push({ text: pkg.name, detail: pkg.owner || 'Package' });
    }
    return choices.slice(0, 8);
}
