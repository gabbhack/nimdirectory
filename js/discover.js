import { playUrl } from "./play.js";
import { load, fullCatalog, examples as allExamples } from "./search/catalog.js";
import { searchExamples, similarExamples } from "./discover-examples.js";
import { importsIn, resolveImport, installCommands, } from "./discover-imports.js";
import { nimCode } from "./nim-code.js";
const $ = (selector) => document.querySelector(selector);
const status = $('#status');
function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text)
        el.textContent = text;
    if (className)
        el.className = className;
    return el;
}
function link(text, url) {
    const el = node('a', text);
    el.href = url;
    return el;
}
function copyButton(code) {
    const text = code.textContent;
    const copy = node('button', 'Copy');
    copy.setAttribute('aria-live', 'polite');
    copy.type = 'button';
    const copyText = async () => {
        try {
            await navigator.clipboard.writeText(text);
            copy.textContent = 'Copied!';
        }
        catch {
            getSelection()?.selectAllChildren(code);
            copy.textContent = 'Selected — copy manually';
        }
        setTimeout(() => {
            copy.textContent = 'Copy';
        }, 2500);
    };
    copy.addEventListener('click', () => {
        copyText().catch(console.error);
    });
    return copy;
}
export function exampleCard(row, pkg) {
    const article = node('article', '', 'example');
    const title = node('h2');
    const base = '/pkg/' + encodeURIComponent(row.package) + '.html';
    title.append(link(pkg?.name || row.package, '/examples/?package=' + encodeURIComponent(row.package)));
    if (pkg?.tags.length)
        title.append(node('span', pkg.tags[0]));
    const pre = node('pre');
    const code = nimCode(row.code);
    pre.append(code);
    const actions = node('div', '', 'discover-actions');
    actions.append(copyButton(code), link('View package', base), link('README', base + '#readme'));
    if (row.source)
        actions.append(link('View source', row.source));
    const url = playUrl(row.code, row.dependencies);
    if (url)
        actions.append(link('Run in Playground', url));
    else
        actions.append(node('span', 'Unsupported project or size for NimPlay'));
    actions.append(link('Similar', '/examples/?similar=' + encodeURIComponent(row.id)), link('Permalink', '/examples/?example=' + encodeURIComponent(row.id)));
    article.append(title, pre, actions);
    return article;
}
export function symbolCard(symbol) {
    const article = node('article', '', 'symbol');
    const title = node('h2');
    title.append(link(symbol.name, symbol.url), node('span', symbol.kind));
    const path = node('div', '', 'discover-actions');
    if (symbol.id === 'std')
        path.append('Standard library');
    else
        path.append(link(symbol.id, '/pkg/' + encodeURIComponent(symbol.id) + '.html'));
    path.append(link(symbol.module, symbol.url.split('#')[0]));
    article.append(title, nimCode(symbol.signature), path);
    return article;
}
async function examples(form) {
    const [rows, packages] = await Promise.all([allExamples(), fullCatalog()]);
    const catalog = new Map(packages.map((p) => [p.id, p]));
    const results = $('#results');
    const more = $('#more');
    for (const pkg of packages) {
        if (pkg.examples)
            $('#example-packages').append(new Option(pkg.name, pkg.id));
    }
    let matches;
    function append() {
        const start = results.childElementCount;
        results.append(...matches.slice(start, start + 12).map((row) => exampleCard(row, catalog.get(row.package))));
        more.hidden = results.childElementCount >= matches.length;
    }
    function render(restore = true) {
        const params = new URLSearchParams(location.search);
        const filters = Object.fromEntries(params);
        if (restore)
            for (const field of form.querySelectorAll('input'))
                field.value = params.get(field.name) || '';
        matches = filters.similar ? similarExamples(rows, filters.similar) : searchExamples(rows, filters, packages);
        const label = filters.similar ? 'similar examples' : matches.length === 1 ? 'example' : 'examples';
        status.textContent = matches.length
            ? matches.length.toLocaleString('en') + ' ' + label
            : filters.example
                ? 'This example is no longer available.'
                : 'No examples found.';
        $('#example-clear').hidden = !params.size;
        results.replaceChildren();
        append();
    }
    let timer;
    function update() {
        clearTimeout(timer);
        const params = new URLSearchParams();
        for (const [key, value] of new FormData(form))
            if (typeof value === 'string' && value.trim())
                params.set(key, value.trim());
        history.replaceState(null, '', params.size ? '?' + params : '/examples/');
        render(false);
    }
    form.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(update, 130);
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        update();
    });
    more.addEventListener('click', append);
    addEventListener('popstate', () => render());
    render();
}
function showCommands(selected) {
    const container = $('#install-results');
    container.replaceChildren();
    const packages = [...selected.values()];
    if (!packages.length)
        return;
    container.append(node('h2', 'Installation'));
    const code = [...selected.keys()].map((name) => 'import "' + name + '"').join('\n');
    const project = playUrl(code + '\n\necho "Ready"\n', packages.map((p) => p.id));
    if (project)
        container.append(link('Open selected imports in NimPlay', project));
    if (packages.some((p) => p.unlisted))
        container.append(node('p', 'Unlisted packages are excluded from Nimble and Atlas commands.'));
    if (packages.some((p) => p.missingRepo))
        container.append(node('p', 'A required repository is unavailable. Check the package page before installing.'));
    for (const [name, lines] of Object.entries(installCommands(packages))) {
        if (!lines.length)
            continue;
        const section = node('div');
        section.append(node('h3', name));
        if (name === 'pnak')
            section.append(node('p', 'Only verified pnak requirements are listed. Add them to your .nimble file and run the command separately.'));
        const commands = name === 'pnak' ? [lines.slice(0, -1), lines.slice(-1)] : [lines];
        for (const group of commands) {
            const row = node('div', '', 'command');
            const code = node('code', group.join('\n'));
            row.append(code, copyButton(code));
            section.append(row);
        }
        container.append(section);
    }
}
async function imports(form) {
    const { modules, packages } = await load('imports');
    const index = new Map(modules);
    const catalog = new Map(packages.map((p) => [p.id, p]));
    const code = $('#import-code');
    const results = $('#import-results');
    function render() {
        const names = importsIn(code.value);
        const selected = new Map();
        const table = node('table');
        const header = table.createTHead().insertRow();
        header.append(node('th', 'Import'), node('th', 'Package'), node('th', 'Install'));
        const body = table.createTBody();
        for (const name of names) {
            const tr = body.insertRow();
            tr.insertCell().append(node('code', name));
            const info = tr.insertCell();
            const command = tr.insertCell();
            const rows = resolveImport(name, index);
            if (!rows.length) {
                info.textContent = name.startsWith('.') ? 'Local module' : 'No package found';
                continue;
            }
            const choose = rows.length > 1 || rows[0].hint;
            if (choose)
                info.append(node('strong', rows[0].hint ? 'Seen in READMEs · verify first' : 'Ambiguous · choose a provider'));
            for (const row of rows) {
                const p = catalog.get(row.id);
                const label = node('label');
                if (choose) {
                    const radio = node('input');
                    radio.type = 'radio';
                    radio.name = name;
                    radio.addEventListener('change', () => {
                        if (p)
                            selected.set(name, p);
                        else
                            selected.delete(name);
                        command.textContent = install;
                        showCommands(selected);
                    });
                    label.append(radio);
                }
                const install = !p
                    ? 'No installation needed'
                    : p.unlisted
                        ? p.pnakRequirements
                            ? 'pnak fetch'
                            : 'See package'
                        : 'nimble install ' + p.name;
                if (!choose) {
                    if (p)
                        selected.set(name, p);
                    command.textContent = install;
                }
                if (p)
                    label.append(link(p.name + (choose && p.owner ? ' · ' + p.owner : ''), '/pkg/' + encodeURIComponent(p.id) + '.html'));
                else
                    label.append('Standard library');
                const docs = row.url || p?.docs;
                if (docs)
                    label.append(' · ', link(row.url ? 'Module docs' : 'Docs', docs));
                info.append(label);
            }
        }
        results.replaceChildren();
        if (names.length)
            results.append(table);
        status.textContent = names.length
            ? names.length + (names.length === 1 ? ' import' : ' imports')
            : 'No imports found. Try “import std/strutils”.';
        showCommands(selected);
    }
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        render();
    });
    for (const button of form.querySelectorAll('button'))
        button.disabled = false;
    status.textContent = '';
    $('#import-demo').addEventListener('click', () => {
        code.value = code.placeholder;
        render();
    });
}
const exampleForm = document.querySelector('#example-filters');
const importForm = document.querySelector('#import-form');
if (exampleForm || importForm) {
    const ready = exampleForm ? examples(exampleForm) : imports(importForm);
    ready.catch((error) => {
        console.error(error);
        status.textContent = 'Could not load the index. Reload this page to try again.';
    });
}
