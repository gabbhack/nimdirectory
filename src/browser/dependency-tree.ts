import { Component, h, render, type ComponentChildren } from './preact.js';
import type { GraphNode } from './compare-data.ts';

type Direction = 'requires' | 'usedBy';
interface EdgeProps {
  graph: ReadonlyMap<string, GraphNode>;
  id: string;
  text: string;
  direction: Direction;
  ancestors: string[];
}

// Only materialize a subtree the first time the reader opens it.
class Edge extends Component<EdgeProps, { loaded: boolean }> {
  state = { loaded: false };

  render({ graph, id, text, direction, ancestors }: EdgeProps): ComponentChildren {
    const node = graph.get(id);
    if (!node) return h('li', null, h('code', null, text), ' · Unresolved');
    const cycle = ancestors.includes(id);
    const constraint =
      direction === 'requires' && text.split(/[\s<>=#@~^]/, 1)[0] === id ? text.slice(id.length).trim() : text;
    const line = [
      h('a', { href: '/pkg/' + encodeURIComponent(id) + '.html' }, node.label),
      constraint && ' ',
      constraint && h('code', null, constraint),
      cycle && ' · Cycle',
      node.archived && ' · Archived',
      node.missing && ' · Unavailable repository',
      !node.manifest && ' · No manifest',
    ];
    if (cycle || !node[direction].length) return h('li', null, line);
    return h(
      'li',
      null,
      h(
        'details',
        {
          onToggle: () => {
            if (!this.state.loaded) this.setState({ loaded: true });
          },
        },
        h('summary', null, line),
        this.state.loaded && branch(graph, node, direction, [...ancestors, id]),
      ),
    );
  }
}

function branch(graph: ReadonlyMap<string, GraphNode>, node: GraphNode, direction: Direction, ancestors: string[]) {
  return h(
    'ul',
    null,
    node[direction].map(([id, text], key) => h(Edge, { key, id, text, direction, ancestors, graph })),
  );
}

export function renderTree(
  holder: HTMLElement,
  graph: ReadonlyMap<string, GraphNode>,
  id: string,
  direction: Direction,
) {
  const root = graph.get(id);
  if (root) render(branch(graph, root, direction, [id]), holder);
}
