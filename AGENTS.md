# Nim Directory

Nim Directory builds a static Nim and Nimony package catalog for GitHub Pages using TypeScript and Effect.

- For missing or incorrect package data, trace `scripts/build.ts` through `scripts/sources.ts` and `scripts/prepare.ts` to the validated snapshot in `scripts/snapshot.ts`.
- For generated output, start in `scripts/render.ts`. HTML templates live in `src/templates/` and browser interactions in `src/browser/`. Use the offline fixture below to reproduce a page locally.
- See [MIGRATION.md](MIGRATION.md) for sequencing. Check `package.json` and workflows for current commands.

## Work in small, testable changes

- Inspect `git status` first. Preserve unrelated work. Do not reset, stage, commit, publish, or reset history unless requested.
- Change one behavior or migrate one component at a time. Add a regression test for each fix. Never weaken a check to pass a port.
- Follow [API.md](API.md), [ANALYTICS.md](ANALYTICS.md), and [DOCUMENTATION.md](DOCUMENTATION.md). Update affected contracts, tests, and commands together. Keep this file short and current.

## Boundaries

- Use strict TypeScript, ESM, and explicit boundary types. Narrow `unknown`; avoid `any`, unchecked casts, and compiler suppressions. Keep Node entry points compatible with the project's TS runner.
- Keep parsing, identity, graph traversal, rankings, and analytics pure. Pass data and one UTC `asOf` explicitly. No I/O, environment reads, UI, Effect runtime, or process globals in domain code.
- Compute each fact once. Return typed results, not mutations of shared packages. Render HTML, JSON, Markdown, feeds, badges, and search indexes from the same validated snapshot.
- Use Effect 4 for orchestration and I/O. Decode external data with Schema. Model expected failures as tagged errors. Provide live, offline, and test services via Layer. Run effects at entry points only.
- Bound concurrency, retries, deadlines, and output per source. Honor `Retry-After`. Preserve valid partial results. Distinguish confirmed absence from failed lookup. Scope resource cleanup; propagate cancellation to I/O. Never swallow a required-stage failure.
- Render static HTML offline with `page()` and the shared TypeScript layout. Escape metadata; only pass trusted markup as `head` or `content`. Use native HTML controls and plain TypeScript for interaction. Load optional modules on demand. Keep server dependencies out of browser bundles. No SPA, server, or database requirement.
- `static/` holds source assets; `.cache/` holds reusable inputs; `.build/` holds intermediates; `dist/` is disposable output. Never use a previous build as input. Do not commit generated files.

## Contracts

- Preserve case-sensitive IDs, `nimony~owner~name`, aliases, URLs, anchors, query parameters, API v1, the Nim client, feeds, Markdown, and local user data. Keep package and documentation pages usable without JS. Keep subscriptions local.
- Distinguish unknown from zero and untested from failed. Count declared, resolved, and unresolved dependencies separately; exclude the compiler from graph metrics. Bump the method when semantics change; never compare growth across methods.
- Merge releases by repository ID and tag, preferring current facts. Never infer downloads from incomplete scans. Count compiler jobs once per package, commit, compiler, and platform; keep version aliases navigable.
- Restore history from the last successful deployment only. Validate before and after updates. Reject missing, corrupt, future, or regressed baselines on normal deploys. Preserve gaps, same-day replacement, and retention. Never use a fixture or cache as a production baseline.
- Keep the home payload below 64 KiB. Show direct matches before Fuse/Pagefind finish. Defer symbols and examples. Preserve focus, keyboard navigation, and query state; ignore stale responses.
- Treat package content as untrusted data. Sanitize HTML, escape by output context, and validate paths and URLs. Never execute third-party manifests or code in the site build. Keep compiler jobs in the isolated worker with pinned images, no network or credentials, read-only inputs, and resource limits.

## Verify changes

Use Node 24, locked npm dependencies, Nim 2.4.4 for stdlib, Python 3 and Chromium for browser checks. Use `npm run format` to apply Prettier. `npm run check` includes type checks, strict linting and formatting. Run relevant checks; report failures and skipped checks. Do not crawl live services for routine tests.

```sh
npm ci --ignore-scripts
npm run check
bash tests/snapshots.sh
bash tests/ci.sh
npm test
NIMDIR_AS_OF=2026-12-24T00:00:00Z NIMDIR_SOURCE=tests/packages.json npm run build
node scripts/baseline.ts dist .build/fixture.json tests/baseline.json
npm run test:browser  # set CHROMIUM for a local executable
```

Run `npm run verify` only on a full build, before compressing history. Compare routes, API data, links, sizes, build time, and peak memory on identical inputs. Transfer verified results via run-specific artifacts, not caches. Deploy only the verified master artifact; never expose secrets to fork PRs.

## Release

1. Bump the version from the latest project `vX.Y.Z` tag. Record the new version in the release notes. Leave the private npm manifest and API schema versions unchanged.
2. Confirm that the [Build workflow](.github/workflows/build.yml) passed for the merged `master` commit. Tag the source commit, never `gh-pages`.
3. Create a new `v<version>` tag on the verified commit, push it and publish a GitHub Release from that tag. Pages deployment runs separately.
