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

function cached<T>(file: string) {
  let request: Promise<T> | undefined;
  return () => {
    request ??= load<T>(file).catch((error) => {
      request = undefined;
      throw error;
    });
    return request;
  };
}

export const initialCatalog = cached<{ all: Package[]; nimony: Package[] }>('initial');
export const fullCatalog = cached<Package[]>('packages');
export const symbols = cached<ApiSymbol[]>('symbols');
export const symbolLinks = cached<SymbolLink[]>('symbolLinks');
export const examples = cached<Example[]>('examples');
