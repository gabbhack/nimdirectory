const key = 'nimdirectory.following';
const button = document.querySelector('button[data-follow]');
const page = document.querySelector('#following');
const link = document.querySelector('#following-link');
function report(text) {
    let status = document.querySelector('#follow-status');
    if (!status && button) {
        status = document.createElement('span');
        status.id = 'follow-status';
        status.setAttribute('role', 'status');
        button.after(status);
    }
    if (status)
        status.textContent = text;
}
async function start() {
    const { changes, forget, readIndex, readLibrary, visit } = await import("./follow-data.js");
    const view = page && (await import("./follow-page.js")).createView({ save, unfollow, report });
    const id = button?.dataset.follow;
    const notice = document.createElement('a');
    notice.id = 'follow-notice';
    notice.href = '/following/';
    let index = null, request;
    let lastWrite;
    function load(raw = localStorage.getItem(key)) {
        return readLibrary(raw === null ? { version: 1, following: {}, collections: {} } : JSON.parse(raw));
    }
    // Re-read inside the lock so visits, imports and clicks in other tabs compose.
    async function save(edit, message = '', replay) {
        function commit() {
            const before = localStorage.getItem(key);
            if (replay && (lastWrite !== replay.write || before !== replay.write.after))
                return false;
            const data = load(replay?.incoming ?? before);
            if (edit(data) === false && !replay)
                return false;
            const json = JSON.stringify(readLibrary(data));
            localStorage.setItem(key, json);
            if (before !== json)
                lastWrite = { before, after: json, edit };
            report(message);
            return true;
        }
        let saved;
        try {
            saved = navigator.locks ? await navigator.locks.request(key, commit) : commit();
        }
        catch {
            report('Could not save. Check local storage access and available space. Saved data was left intact.');
            return false;
        }
        refresh();
        return saved;
    }
    function unfollow(id) {
        let confirmed = false;
        return save((data) => {
            if (!confirmed &&
                Object.values(data.collections).some((ids) => ids.includes(id)) &&
                !confirm('Unfollow ' + id + ' and remove it from all collections?'))
                return false;
            confirmed = true;
            forget(data, id);
        });
    }
    function fetchIndex() {
        // A single public index keeps the contents of the library on the device.
        return (request ??= fetch('/js/follow.json', { cache: 'no-cache' })
            .then(async (response) => {
            if (!response.ok)
                throw Error();
            index = readIndex(await response.json());
            refresh();
            return index;
        })
            .catch(() => {
            report('Could not check for updates. Reload to try again.');
            request = null;
        }));
    }
    function refresh() {
        let data;
        try {
            data = load();
        }
        catch {
            report('Could not read your saved packages. Check local storage access. No data was changed.');
            return;
        }
        const ids = Object.keys(data.following);
        if (link)
            link.textContent = ids.length ? '★ Following (' + ids.length + ')' : '☆ Following';
        if (button && id) {
            const active = Boolean(data.following[id]);
            button.hidden = false;
            button.setAttribute('aria-pressed', String(active));
            button.textContent = active ? '★ Following' : '☆ Follow';
            button.title = active ? 'Unfollow this package' : 'Get updates on your next visit';
        }
        if (!index && (ids.length || (page && data.recent.length)))
            void fetchIndex();
        const updates = new Map();
        for (const id of ids) {
            const notes = changes(data.following[id], index?.[id]);
            if (notes.length)
                updates.set(id, notes);
        }
        if (view)
            view(data, index, updates);
        else if (updates.size) {
            notice.textContent =
                (updates.size === 1 ? '1 followed package has' : updates.size + ' followed packages have') +
                    ' updates. View changes →';
            document.querySelector('#main').prepend(notice);
        }
        else
            notice.remove();
    }
    if (button && id) {
        button.onclick = async () => {
            button.disabled = true;
            if (button.getAttribute('aria-pressed') === 'true')
                await unfollow(id);
            else {
                const catalogue = await fetchIndex();
                if (catalogue?.[id])
                    await save((data) => {
                        data.following[id] ??= catalogue[id];
                    });
                else if (catalogue)
                    report('Package missing from the current catalogue. Reload to try again.');
            }
            button.disabled = false;
        };
    }
    addEventListener('storage', (event) => {
        if (event.key && event.key !== key)
            return;
        // Web Locks can pass to a renderer before it sees the preceding storage event.
        // Reapply our edit to that earlier write only while both share the same base.
        if (lastWrite && event.key === key && event.oldValue === lastWrite.before && event.newValue) {
            void save(lastWrite.edit, '', { write: lastWrite, incoming: event.newValue });
        }
        else
            lastWrite = undefined;
        refresh();
    });
    function show() {
        index = request = null;
        refresh();
        if (id)
            save((data) => {
                data.recent = visit(data.recent, id);
            }).catch(console.error);
    }
    addEventListener('pageshow', (event) => {
        if (event.persisted)
            show();
    });
    show();
}
// Visits alone shouldn't make a catalogue page fetch the following modules or index.
function check() {
    if (!button && !page) {
        try {
            if (!Object.keys(JSON.parse(localStorage.getItem(key) || 'null')?.following || {}).length)
                return;
        }
        catch {
            return;
        }
    }
    removeEventListener('storage', check);
    removeEventListener('pageshow', check);
    start().catch(() => report('Could not load Following. Reload to try again.'));
}
addEventListener('storage', check);
addEventListener('pageshow', check);
check();
export {};
