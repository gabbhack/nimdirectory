import { mergeLibrary, readLibrary } from "./follow-data.js";
const $ = (id) => document.getElementById(id);
const nameOf = (id) => (id.startsWith('nimony~') ? id.slice(7).replace('~', '/') : id);
function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
}
function action(label, click) {
    const button = element('button', label);
    button.type = 'button';
    button.onclick = () => {
        click()?.catch(console.error);
    };
    return button;
}
function packageLink(id, index) {
    if (!index?.[id])
        return element('span', nameOf(id));
    const link = element('a', nameOf(id));
    link.href = '/pkg/' + encodeURIComponent(id) + '.html';
    return link;
}
export function createView({ save, unfollow, report }) {
    let selected = '';
    const picker = $('follow-import');
    const input = $('collection-name');
    const select = $('collection-package');
    if (!(picker instanceof HTMLInputElement) ||
        !(input instanceof HTMLInputElement) ||
        !(select instanceof HTMLSelectElement))
        throw Error('Invalid Following form');
    $('follow-open').onclick = () => picker.click();
    picker.onchange = async () => {
        const file = picker.files?.[0];
        picker.value = '';
        if (!file)
            return;
        if (file.size > 16 * 1024 * 1024)
            return report('Choose a JSON file up to 16 MB.');
        try {
            const incoming = readLibrary(JSON.parse(await file.text()));
            await save((data) => mergeLibrary(data, incoming), 'Imported packages and collections.');
        }
        catch {
            report('Invalid Following JSON. Your library was left intact.');
        }
    };
    $('follow-clear').onclick = () => save((data) => {
        data.recent = [];
    }, 'History cleared.');
    $('collection-create').onsubmit = async (event) => {
        event.preventDefault();
        const name = input.value.trim();
        if (!name)
            return report('Enter a collection name.');
        if (await save((data) => {
            if (data.collections[name]) {
                report('A collection with this name already exists.');
                return false;
            }
            data.collections[name] = [];
            selected = name;
        }))
            input.value = '';
    };
    $('collection-add').onsubmit = (event) => {
        event.preventDefault();
        const name = selected;
        const id = select.value;
        save(({ collections, following }) => {
            if (collections[name] && following[id] && !collections[name].includes(id))
                collections[name].push(id);
        }).catch(console.error);
    };
    $('collection-delete').onclick = () => {
        const name = selected;
        if (confirm('Delete “' + name + '”? You will still follow its packages.')) {
            save((data) => {
                delete data.collections[name];
            }).catch(console.error);
        }
    };
    return function render(data, index, updates) {
        const { following, collections, recent } = data;
        $('follow-files').hidden = document.querySelector('.follow-grid').hidden = false;
        $('follow-export').onclick = () => {
            const json = JSON.stringify({ version: 1, following, collections });
            const download = element('a');
            download.download = 'nim-directory-following.json';
            download.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
            download.click();
            setTimeout(() => URL.revokeObjectURL(download.href), 1000);
        };
        if (!collections[selected])
            selected = '';
        const all = Object.keys(following).sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
        const members = new Set(collections[selected] || all);
        const tabs = $('collection-list');
        tabs.replaceChildren();
        for (const [name, ids] of [['', all], ...Object.entries(collections)]) {
            const tab = action(name || 'All packages', () => {
                selected = name;
                render(data, index, updates);
                tabs.querySelector('[aria-pressed=true]').focus();
            });
            tab.append(element('span', String(ids.length)));
            tab.setAttribute('aria-pressed', String(name === selected));
            tabs.append(tab);
        }
        $('collection-add').hidden = !selected;
        if (selected) {
            const previous = select.value;
            const choices = all.filter((id) => !members.has(id));
            select.replaceChildren(new Option('Choose a followed package', ''), ...choices.map((id) => new Option(nameOf(id), id)));
            if (choices.includes(previous))
                select.value = previous;
            select.hidden = $('collection-add').querySelector('button').hidden = !choices.length;
        }
        const rows = all.filter((id) => members.has(id)).sort((a, b) => Number(updates.has(b)) - Number(updates.has(a)));
        const unread = rows.filter((id) => updates.has(id));
        function mark(ids) {
            save((data) => {
                for (const id of ids) {
                    const seen = data.following[id], current = index?.[id];
                    if (!seen || !current)
                        continue;
                    // An acknowledged newer date invalidates the previously known commit.
                    if (!current.commit && current.updated > seen.updated)
                        delete seen.commit;
                    Object.assign(seen, current);
                }
            }, 'Updates marked as seen.').catch(console.error);
        }
        $('follow-title').textContent = (selected || 'All packages') + ' (' + rows.length + ')';
        $('follow-mark-all').hidden = !unread.length;
        $('follow-mark-all').textContent = 'Mark ' + unread.length + ' as seen';
        $('follow-mark-all').onclick = () => mark(unread);
        $('follow-empty').hidden = Boolean(all.length);
        const list = $('follow-list');
        list.replaceChildren();
        if (!rows.length && all.length)
            list.append(element('li', 'Add a followed package to this collection.'));
        for (const id of rows) {
            const row = element('li');
            const detail = element('div');
            const current = index?.[id];
            const notes = updates.get(id);
            detail.append(packageLink(id, index));
            if (notes) {
                row.className = 'follow-updated';
                detail.append(element('small', notes.join(' · ')));
            }
            else {
                const latest = current?.stable
                    ? 'Release ' + current.stable
                    : current?.prerelease
                        ? 'Pre-release ' + current.prerelease
                        : current?.latestTag
                            ? 'Tag ' + current.latestTag
                            : current?.version && 'Dev ' + current.version;
                const status = !index
                    ? 'Updates unavailable'
                    : !current
                        ? 'Not in the current catalogue'
                        : Object.keys(current).length
                            ? 'Up to date'
                            : 'No version or commit data';
                detail.append(element('small', [latest, status].filter(Boolean).join(' · ')));
            }
            row.append(detail);
            if (notes)
                row.append(action('Mark seen', () => mark([id])));
            const name = selected;
            if (name) {
                row.append(action('Remove', () => save(({ collections }) => {
                    if (collections[name])
                        collections[name] = collections[name].filter((item) => item !== id);
                })));
            }
            else
                row.append(action('Unfollow', () => unfollow(id)));
            list.append(row);
        }
        $('follow-clear').hidden = !recent.length;
        $('follow-recent').replaceChildren(...recent.map((id) => {
            const item = element('li');
            item.append(packageLink(id, index));
            return item;
        }));
        if (!recent.length)
            $('follow-recent').append(element('li', 'No package pages visited yet.'));
    };
}
