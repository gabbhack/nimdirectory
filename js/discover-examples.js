import { identifier, resolvePackageId } from "./package-id.js";
import { nimSource } from "./discover-imports.js";
export function searchExamples(items, { q = '', package: pkg, example, function: fn, import: path } = {}, packages) {
    const words = q.trim().split(/\s+/).filter(Boolean).map(identifier);
    const target = identifier(fn);
    const module = identifier(path);
    const packageId = pkg && resolvePackageId(pkg, packages ?? items);
    return items.filter((row) => {
        if ((example && row.id !== example) || (pkg && row.package !== packageId))
            return false;
        if (module && !row.imports.some((name) => identifier(name).includes(module)))
            return false;
        if (target && !functions(row.code).has(target))
            return false;
        if (!words.length)
            return true;
        const source = identifier(row.code);
        return words.every((word) => source.includes(word));
    });
}
// Include Nim's f(x), f[T](x), x.f and command syntax. This is a lexical
// search through snippets, including incomplete ones, without executing code.
function functions(code) {
    const calls = new Set();
    for (const line of nimSource(code).split('\n')) {
        if (/^\s*(?:from|import|include|proc|func|type|method|template|macro)\b/.test(line))
            continue;
        for (const [, call, method, command] of line.matchAll(/\b([a-zA-Z_]\w*)(?=\s*(?:\[[^\]]+\])?\()|\.([a-zA-Z_]\w*)|(?:^|=)\s*([a-zA-Z_]\w*)\s+/g)) {
            const name = call || method || command;
            if (!/^(let|var|const|for|if|else|elif|while|when|return|discard|do|of|case|assert)$/.test(name))
                calls.add(identifier(name));
        }
    }
    return calls;
}
export function similarExamples(items, exampleId) {
    const source = items.find((row) => row.id === exampleId);
    if (!source)
        return [];
    const imports = new Set(source.imports.map(identifier));
    const names = functions(source.code);
    const scores = new Map();
    for (const row of items) {
        if (row.id === exampleId)
            continue;
        let score = row.package === source.package ? 1 : 0;
        for (const path of row.imports)
            if (imports.has(identifier(path)))
                score += 3;
        for (const name of functions(row.code))
            if (names.has(name))
                score += 2;
        if (score)
            scores.set(row, score);
    }
    return [...scores.keys()].sort((a, b) => scores.get(b) - scores.get(a));
}
