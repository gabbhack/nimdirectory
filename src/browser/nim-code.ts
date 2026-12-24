import type hljs from './highlight-nim.js';

let highlighter: Promise<typeof hljs | null>;

export function nimCode(text: string) {
  const code = document.createElement('code');
  code.textContent = text;
  // Match the README size limit. Keep raw code usable while loading or offline.
  if (text.length <= 32000) {
    highlighter ??= import('./highlight-nim.js').then((module) => module.default).catch(() => null);
    highlighter
      .then((hljs) => {
        if (hljs && code.isConnected) code.innerHTML = hljs.highlight(text, { language: 'nim' }).value;
      })
      .catch((error) => console.warn('Could not highlight Nim code', error));
  }
  return code;
}
