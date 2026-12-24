import { Component, h, render } from './preact.js';
// Only materialize a subtree the first time the reader opens it.
class Edge extends Component {
    state = { loaded: false };
    render({ graph, id, text, direction, ancestors }) {
        const node = graph.get(id);
        if (!node)
            return h('li', null, h('code', null, text), ' · Unresolved');
        const cycle = ancestors.includes(id);
        const constraint = direction === 'requires' && text.split(/[\s<>=#@~^]/, 1)[0] === id ? text.slice(id.length).trim() : text;
        const line = [
            h('a', { href: '/pkg/' + encodeURIComponent(id) + '.html' }, node.label),
            constraint && ' ',
            constraint && h('code', null, constraint),
            cycle && ' · Cycle',
            node.archived && ' · Archived',
            node.missing && ' · Unavailable repository',
            !node.manifest && ' · No manifest',
        ];
        if (cycle || !node[direction].length)
            return h('li', null, line);
        return h('li', null, h('details', {
            onToggle: () => {
                if (!this.state.loaded)
                    this.setState({ loaded: true });
            },
        }, h('summary', null, line), this.state.loaded && branch(graph, node, direction, [...ancestors, id])));
    }
}
function branch(graph, node, direction, ancestors) {
    return h('ul', null, node[direction].map(([id, text], key) => h(Edge, { key, id, text, direction, ancestors, graph })));
}
export function renderTree(holder, graph, id, direction) {
    const root = graph.get(id);
    if (root)
        render(branch(graph, root, direction, [id]), holder);
}
