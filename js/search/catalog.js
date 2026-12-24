export async function load(file) {
    const response = await fetch('/js/' + file + '.json');
    if (!response.ok)
        throw new Error(response.statusText);
    return response.json();
}
let initial;
let catalog;
let api;
let links;
let snippets;
export const initialCatalog = () => (initial ??= load('initial'));
export const fullCatalog = () => (catalog ??= load('packages'));
export const symbols = () => (api ??= load('symbols'));
export const symbolLinks = () => (links ??= load('symbolLinks'));
export const examples = () => (snippets ??= load('examples'));
