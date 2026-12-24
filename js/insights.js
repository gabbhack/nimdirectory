"use strict";
// Charts and tables start as ordinary links and complete, indexable rows.
const chart = document.querySelector('.ix-months');
if (chart) {
    const links = [...chart.querySelectorAll('.ix-bars a')];
    const panels = [...chart.querySelectorAll('.ix-month-info > *')];
    function select(id) {
        for (const link of links) {
            const match = link.hash === '#' + id;
            if (match)
                link.setAttribute('aria-current', 'true');
            else
                link.removeAttribute('aria-current');
        }
        for (const panel of panels)
            panel.hidden = panel.id !== id;
    }
    for (const link of links)
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
                return;
            event.preventDefault();
            select(link.hash.slice(1));
        });
    const selected = panels.find((p) => '#' + p.id === location.hash);
    select((selected || panels.at(-1)).id);
}
const collate = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
for (const controls of document.querySelectorAll('.ix-controls')) {
    const table = controls.parentElement.querySelector('table');
    const body = table.tBodies[0];
    const rows = [...body.rows];
    const field = controls.querySelector('input');
    const before = controls.querySelector('.ix-before'), after = controls.querySelector('.ix-after');
    const status = controls.querySelector('[role=status]');
    const size = 10;
    let index = 0;
    function display(start) {
        index = start;
        const search = field.value.trim().toLowerCase();
        const matches = rows.filter((row) => row.textContent.toLowerCase().includes(search));
        body.replaceChildren(...matches.slice(index, index + size));
        before.disabled = index === 0;
        after.disabled = index + size >= matches.length;
        status.textContent = matches.length
            ? `${index + 1}–${Math.min(index + size, matches.length)} of ${matches.length}`
            : 'No matches';
    }
    const headers = [...table.tHead.rows[0].cells];
    for (const [i, header] of headers.entries()) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = header.textContent;
        button.addEventListener('click', () => {
            const order = header.getAttribute('aria-sort');
            const descending = order ? order === 'ascending' : i > 0;
            for (const h of headers)
                h.removeAttribute('aria-sort');
            header.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
            rows.sort((a, b) => {
                const x = a.cells[i].textContent, y = b.cells[i].textContent;
                if (x === '—' || y === '—')
                    return Number(x === '—') - Number(y === '—');
                const numeric = Number(x.replaceAll(',', '')) - Number(y.replaceAll(',', ''));
                return (descending ? -1 : 1) * (Number.isNaN(numeric) ? collate.compare(x, y) : numeric);
            });
            display(0);
        });
        header.replaceChildren(button);
    }
    before.addEventListener('click', () => display(index - size));
    after.addEventListener('click', () => display(index + size));
    field.addEventListener('input', () => display(0));
    display(0);
    controls.hidden = false;
}
