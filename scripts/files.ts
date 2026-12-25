import { Context, Data, Effect, Layer } from 'effect';
import type { SourcePackage } from './sources.ts';

export interface SourceFile {
  name: string;
  type?: string;
  oid?: string;
  text?: string;
  observedAt?: string | null;
}
export type FileKey = 'manifest' | 'readme';

export const maxBytes = 512 * 1024;
export const segment = /^[a-z\d_][a-z\d_.-]*$/i;

type RequestOptions = { headers?: Record<string, string>; method?: string; body?: string };
export class HttpError extends Data.TaggedError('HttpError')<{
  message: string;
  status?: number;
  headers?: Headers;
  cause?: unknown;
}> {}

export class Http extends Context.Service<
  Http,
  {
    get: (url: string, limit: number, options?: RequestOptions) => Effect.Effect<string, HttpError>;
  }
>()('nimdirectory/Http') {}

export const httpLive = Layer.succeed(Http, {
  get: (url, limit, options) =>
    Effect.tryPromise({
      try: (signal) => get(url, limit, options, signal),
      catch: (cause) => (cause instanceof HttpError ? cause : new HttpError({ message: String(cause), cause })),
    }),
});

export async function get(url: string, limit: number, options: RequestOptions = {}, signal: AbortSignal) {
  const headers = { ...options.headers };
  const timeout = AbortSignal.timeout(15000);
  if (url.startsWith('https://api.github.com/') && process.env.GH_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;
  }
  const res = await fetch(url, {
    ...options,
    headers,
    signal: AbortSignal.any([signal, timeout]),
    redirect: 'error',
  });
  if (!res.ok) {
    await res.body?.cancel();
    throw new HttpError({ message: `HTTP ${res.status} for ${url}`, status: res.status, headers: res.headers });
  }
  if ((!res.body && res.status !== 200) || res.headers.get('content-type')?.startsWith('text/html')) {
    await res.body?.cancel();
    throw new Error(`Not a raw file: ${url}`);
  }
  if (!res.body) return '';
  let body = '',
    bytes = 0;
  for await (const chunk of res.body.pipeThrough(new TextDecoderStream())) {
    bytes += Buffer.byteLength(chunk);
    if (bytes > limit) throw new Error(`Too large: ${url}`);
    body += chunk;
  }
  return body;
}

export function sourceFiles(entries: SourceFile[], name: string) {
  const files = entries.filter((e) => e.type === 'blob');
  const manifests = files.filter((e) => segment.test(e.name) && /\.(nimble|nimk)$/i.test(e.name));
  const manifest =
    manifests.find((e) => e.name.split('.').slice(0, -1).join('.').toLowerCase() === name.toLowerCase()) ||
    (manifests.length === 1 ? manifests[0] : null) ||
    (!manifests.length && files.find((e) => e.name === '.nimble')) ||
    null;
  const readme =
    files.find((e) => /^readme\.(md|markdown|mdown)$/i.test(e.name)) ||
    files.find((e) => /^readme(\.(rst|txt))?$/i.test(e.name));
  return { manifest, readme };
}

export function cachedFiles(
  pkg: SourcePackage,
  old: SourcePackage | undefined,
  keys: FileKey[] = ['manifest', 'readme'],
) {
  for (const key of keys) {
    if (key === 'manifest') pkg.manifestLookupFailed = true;
    if (old?.[key]?.text != null) pkg[key] ??= old[key];
  }
}
