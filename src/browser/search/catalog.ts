import type { Example } from '../discover-examples.ts';
import type { ApiSymbol, SymbolLink } from '../docs-search.ts';

export interface Package {
  id: string;
  name: string;
  tags: string[];
  aliases?: string[];
  version?: string;
  description?: string;
  owner?: string;
  author?: string;
  url?: string;
  license?: string;
  updated?: string;
  stars?: number;
  nimony?: boolean;
  archived?: boolean;
  depends?: string[];
  dependencies?: number;
  declaredDirect?: number;
  resolvedDirect?: number;
  unresolvedDirect?: number;
  dependents?: number;
  nimRequirement?: string;
  kind?: string;
  host?: string;
  platforms?: string[];
  docs?: boolean;
  releases?: boolean;
  readme?: boolean;
  examples?: number;
  symbols?: number;
}

export async function load<T>(file: string): Promise<T> {
  const response = await fetch('/js/' + file + '.json');
  if (!response.ok) throw new Error(response.statusText);
  return response.json();
}

let initial: Promise<{ all: Package[]; nimony: Package[] }>;
let catalog: Promise<Package[]>;
let api: Promise<ApiSymbol[]>;
let links: Promise<SymbolLink[]>;
let snippets: Promise<Example[]>;

export const initialCatalog = () => (initial ??= load('initial'));
export const fullCatalog = () => (catalog ??= load('packages'));
export const symbols = () => (api ??= load<ApiSymbol[]>('symbols'));
export const symbolLinks = () => (links ??= load<SymbolLink[]>('symbolLinks'));
export const examples = () => (snippets ??= load('examples'));
