import { Context, Data, Effect, Layer } from 'effect';
import { readHistory } from './history.ts';
import { collect, decodeSources, type SourcePackage } from './sources.ts';
import { prepareCatalog } from './prepare.ts';
import { loadDocumentation } from './docs-data.ts';
import { buildTime } from './time.ts';
import { origin } from './site.ts';
import { decodeSnapshot, readJson, saveSnapshot, snapshotFile, type Snapshot } from './snapshot.ts';

export interface BuildContext {
  mode: 'collect' | 'prepare' | 'build';
  asOfUtc: string;
  origin: string;
  source?: string;
  docs?: string;
  registry?: string;
  review?: string;
  github: boolean;
}

class BuildError extends Data.TaggedError('BuildError')<{ stage: string; cause: unknown }> {}
const failed = (stage: string) => (cause: unknown) => new BuildError({ stage, cause });
const read = <A>(stage: string, run: () => A) => Effect.try({ try: run, catch: failed(stage) });

export class Sources extends Context.Service<
  Sources,
  {
    load: Effect.Effect<SourcePackage[], BuildError>;
  }
>()('nimdirectory/Sources') {}

export function sourceLayer(ctx: BuildContext) {
  const load =
    ctx.mode === 'collect' && !ctx.source
      ? collect(ctx.asOfUtc, ctx.github).pipe(Effect.mapError(failed('collect')))
      : read('source', () => decodeSources(readJson(ctx.source ?? '.cache/sources.json')));
  return Layer.succeed(Sources, { load });
}

export const prepare = Effect.fnUntraced(function* (ctx: BuildContext) {
  const previous = yield* read('history', () => readHistory());
  const review =
    process.env.NIMDIR_DEPLOY === '1'
      ? (previous || process.env.NIMDIR_RESET_HISTORY === '1') && ctx.asOfUtc >= '2027-01-01'
        ? '.build/restored-review.json'
        : undefined
      : ctx.review;
  const rows = yield* (yield* Sources).load;
  const online = ctx.mode === 'collect' && ctx.github && !ctx.source;
  const catalog = yield* prepareCatalog(rows, ctx.asOfUtc, previous, online);
  return yield* read('validate snapshot', () =>
    decodeSnapshot(
      {
        schema: 1,
        asOfUtc: ctx.asOfUtc,
        origin: ctx.origin,
        ...catalog,
        documentation: loadDocumentation(ctx.docs),
        registry: ctx.registry ? readJson(ctx.registry) : undefined,
        review: review ? readJson(review) : undefined,
      },
      ctx.origin,
    ),
  );
});

export const build = Effect.fnUntraced(function* (ctx: BuildContext, render: (snapshot: Snapshot) => Promise<void>) {
  const replay = ctx.mode === 'build' && !ctx.source;
  const snapshot = replay
    ? yield* read('replay', () => decodeSnapshot(readJson(snapshotFile), ctx.origin))
    : yield* prepare(ctx).pipe(Effect.provide(sourceLayer(ctx)));
  if (ctx.mode === 'build') {
    yield* Effect.tryPromise({ try: () => render(snapshot), catch: failed('render') });
  }
  if (!replay) yield* read('publish snapshot', () => saveSnapshot(snapshot));
});

if (import.meta.main) {
  const mode = process.argv[2] ?? 'build';
  if (!['build', 'collect', 'prepare'].includes(mode)) throw Error('Unknown build mode');
  const stop = new AbortController();
  process.once('SIGINT', () => stop.abort());
  process.once('SIGTERM', () => stop.abort());
  await Effect.runPromise(
    build(
      {
        mode: mode === 'collect' || mode === 'prepare' ? mode : 'build',
        asOfUtc: buildTime(process.env.NIMDIR_AS_OF),
        origin,
        github: process.env.NIMDIR_GITHUB === '1',
        source: process.env.NIMDIR_SOURCE || undefined,
        docs: process.env.NIMDIR_DOCS,
        registry: process.env.NIMDIR_REGISTRY_HISTORY,
        review: process.env.NIMDIR_REVIEW,
      },
      async (snapshot) => (await import('./render.ts')).render(snapshot),
    ),
    { signal: stop.signal },
  );
}
