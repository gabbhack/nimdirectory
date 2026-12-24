import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  publicDir: './static',
  outDir: './.build/html',
  build: { format: 'file' },
  compressHTML: false,
});
