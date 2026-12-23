import { revisions } from './revisions.js';

// NimPlay reads the project from the fragment and asks before fetching packages.
export function playUrl(code, packages = [], ref, compiler) {
  let binary = '';
  for (const byte of new TextEncoder().encode(code)) binary += String.fromCharCode(byte);
  const encoded = btoa(binary).replaceAll('+', '-').replaceAll('/', '_');
  const ids = [...new Set(packages)];
  if (ids.length > 32 || ids.some(id => !Object.hasOwn(revisions, id))) return '';
  const dependencies = ids.map(id => {
    const version = id === packages[0] && ref || revisions[id];
    return version && /^(?:[vV]?\d+(?:\.\d+)*(?:-[A-Za-z0-9]+(?:[.-][A-Za-z0-9]+)*)?|[a-f0-9]{40})$/.test(version) &&
      version.length <= 128 ? id + '@' + version : id;
  });
  const selection = dependencies.length ? '&p=' + dependencies.join(',') : '';
  const url = 'https://nimplay.eu.org/#b=' + encoded + selection + (compiler ? '&v=' + encodeURIComponent(compiler) : '');
  return url.length <= 1900000 ? url : '';
}
