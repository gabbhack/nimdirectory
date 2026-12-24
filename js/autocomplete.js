// Keep focus on the combobox so keyboard and touch selection behave alike.
export function autocomplete(input, accept) {
    const list = document.getElementById(input.getAttribute('aria-controls'));
    let options = [];
    let selected = -1;
    function select(index) {
        list.children[selected]?.setAttribute('aria-selected', 'false');
        selected = index;
        if (index < 0) {
            input.removeAttribute('aria-activedescendant');
            return;
        }
        const item = list.children[index];
        input.setAttribute('aria-activedescendant', item.id);
        item.setAttribute('aria-selected', 'true');
        item.scrollIntoView({ block: 'nearest' });
    }
    function toggle(open) {
        select(-1);
        list.hidden = !open;
        input.setAttribute('aria-expanded', String(open));
    }
    function choose(index) {
        toggle(false);
        accept(options[index]);
    }
    input.addEventListener('keydown', (event) => {
        if (event.isComposing || !options.length)
            return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (list.hidden)
                toggle(true);
            if (event.key === 'ArrowDown')
                select((selected + 1) % options.length);
            else
                select(selected <= 0 ? options.length - 1 : selected - 1);
        }
        else if (event.key === 'Escape' && !list.hidden) {
            event.preventDefault();
            toggle(false);
        }
        else if (event.key === 'Enter' && !list.hidden && selected >= 0) {
            event.preventDefault();
            choose(selected);
        }
    });
    input.addEventListener('focus', () => toggle(options.length > 0));
    input.addEventListener('blur', () => toggle(false));
    input.form.addEventListener('submit', () => toggle(false));
    list.addEventListener('mousedown', (event) => event.preventDefault());
    list.addEventListener('click', (event) => {
        if (!(event.target instanceof Element))
            return;
        const item = event.target.closest('li');
        if (item)
            choose(Number(item.dataset.index));
    });
    return (items) => {
        toggle(false);
        options = items;
        list.replaceChildren(...items.map(({ text, detail }, index) => {
            const li = document.createElement('li');
            li.id = `choice-${index}`;
            li.dataset.index = String(index);
            li.setAttribute('role', 'option');
            li.setAttribute('aria-selected', 'false');
            const label = document.createElement('span');
            label.textContent = text;
            const hint = document.createElement('small');
            hint.textContent = detail;
            li.append(label, hint);
            return li;
        }));
        if (items.length && document.activeElement === input)
            toggle(true);
    };
}
