import Fuse from './fuse.js';
let term = location.pathname
    .split('/')
    .filter(Boolean)
    .pop()
    ?.replace(/\.html$/, '');
if (term) {
    try {
        term = decodeURIComponent(term);
    }
    catch {
        /* Search the original path. */
    }
}
if (term) {
    document.querySelector('#retry').href = '/?q=' + encodeURIComponent(term);
    const response = await fetch('/js/packages.json').catch(() => null);
    if (response?.ok) {
        const packages = await response.json();
        const search = new Fuse(packages, { keys: ['name', 'aliases'], threshold: 0.4 });
        for (const { item } of search.search(term.slice(0, 200), { limit: 6 })) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '/pkg/' + encodeURIComponent(item.id) + '.html';
            a.textContent = item.name;
            li.append(a, ' — ', item.description || '');
            document.querySelector('#suggestions').append(li);
        }
    }
}
