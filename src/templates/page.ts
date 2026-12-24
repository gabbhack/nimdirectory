import { readFileSync } from 'node:fs';

export interface PageInput {
  title: string;
  description: string;
  canonical: string;
  image: string;
  head: string;
  content: string;
  buildTime: string;
}

export function readPage(path: string): PageInput {
  return JSON.parse(readFileSync('.build/pages' + path + '.json', 'utf8'));
}
