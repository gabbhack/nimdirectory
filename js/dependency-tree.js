function code(text) {
    const element = document.createElement('code');
    element.textContent = text;
    return element;
}
export function renderTree(holder, graph, id, direction) {
    function branch(root, ancestors) {
        const list = document.createElement('ul');
        for (const [id, text] of root[direction]) {
            const item = document.createElement('li');
            list.append(item);
            const node = graph.get(id);
            if (!node) {
                item.append(code(text), ' · Unresolved');
                continue;
            }
            const cycle = ancestors.includes(id);
            let line = item;
            if (!cycle && node[direction].length) {
                const details = document.createElement('details');
                line = document.createElement('summary');
                details.append(line);
                details.addEventListener('toggle', () => details.append(branch(node, [...ancestors, id])), { once: true });
                item.append(details);
            }
            const link = document.createElement('a');
            link.href = '/pkg/' + encodeURIComponent(id) + '.html';
            link.textContent = node.label;
            line.append(link);
            const constraint = direction === 'requires' && text.split(/[\s<>=#@~^]/, 1)[0] === id ? text.slice(id.length).trim() : text;
            if (constraint)
                line.append(' ', code(constraint));
            if (cycle)
                line.append(' · Cycle');
            if (node.archived)
                line.append(' · Archived');
            if (node.missing)
                line.append(' · Unavailable repository');
            if (!node.manifest)
                line.append(' · No manifest');
        }
        return list;
    }
    const root = graph.get(id);
    if (root)
        holder.append(branch(root, [id]));
}
