# [Nim Directory](https://nimble.eu.org/)

[![Build](https://github.com/gabbhack/nimdirectory/actions/workflows/build.yml/badge.svg)](https://github.com/gabbhack/nimdirectory/actions/workflows/build.yml)

A static package explorer for **Nim** and **[Nimony (Nim 3)](https://nimble.eu.org/nimony/)**. TypeScript and Effect prepare the catalog. TypeScript templates write static HTML directly to `dist/` for GitHub Pages. No database or search backend.

- Press `/` to search packages, aliases, tags, authors, dependencies and READMEs (including code) together. Use ↑ / ↓ and Enter to complete a package, tag or identifier, or Esc to dismiss.
- Search packages, symbols, examples and READMEs from the same field. Use the result links to switch views. Package relevance favors exact names and aliases, then matching tags, metadata, API symbols, README text and typo matches. Archived packages are ranked lower. Pagefind only indexes the README. A mismatched catalogue fingerprint disables its results while metadata remains searchable.
- Combine terms with filters such as `tag:http tag:server`, `owner:treeform`, `author:"John Doe"`, `license:MIT`, `stars:>100`, `updated:2026`, `depends:chronos`, `is:archived`, `is:nimony`, `has:docs`, `has:examples`, `has:releases`, `dependencies:<=3`, `dependents:>2`, `host:github`, `kind:library`, `platform:linux` or `nim:2.4.4`. Repeated tags require every listed tag. The Filters panel offers the same common criteria. Share a search via its URL, including `view=api`, `view=examples` or `view=readme`. Existing `?q=…`, `?tag=…`, `?nimony=1`, `?sort=…` and `?full=1` links still work.
- “My Nim version” saves the selected compiler in this browser (localStorage key `nimVersion`). “Compatible only” includes packages whose declared numeric Nim constraints match. Missing or unsupported requirements and Nimony projects have separate labels. A match does not establish that documentation generation, compilation or tests succeeded.
- [Examples](https://nimble.eu.org/examples/) indexes fenced Nim snippets in READMEs. Search by code, package ID, function or import. Permalinks identify the package and a digest of the code, so moving a snippet within its README keeps the link. Similarity uses shared imports, call names and the source package. Run in Playground is available for supported project links. The builder never runs snippets.
- [Find packages by import](https://nimble.eu.org/imports/) reads pasted code locally, matches names, aliases and indexed modules, and generates Nimble and Atlas commands, .nimble requirements and pnak instructions where available. Imported paths found only in READMEs are unverified suggestions. Choose a provider before generating commands for ambiguous names. Explicit `std/` and `pkg/` paths disambiguate standard and third-party modules. Open the selected imports as a minimal NimPlay project without sending the rest of the pasted code. Parsing is lexical and cannot resolve conditionals or generated code.
- Package pages include installation instructions, repository and documentation links, versions, releases, GitHub stats, dependencies and reverse dependencies when available. They remain readable without JavaScript.
- Choose **Nimble** (`nimble install <name>`) or **[Atlas](https://github.com/nim-lang/atlas)** (`atlas use <name>` in your project) on a registry package page. Your browser remembers the choice.

## Data sources

The [Nimble registry](https://github.com/nim-lang/packages/blob/master/packages.json) is authoritative for registered packages and aliases. To add or update one, [submit it upstream](https://github.com/nim-lang/packages/). As in `pnak search --nimony`, the Nimony collection uses `nimony` / `nim3` tags and GitHub topics. It also recognises `compiler = "nimony"` in manifests. Extra projects must be public, non-fork, non-archived Nim repositories with an identifiable root `.nimble` or `.nimk` file. They have separate URLs and no misleading Nimble install command. **Inclusion is not a compilation test.**

The builder reads public files, never runs package scripts. The catalogue reads literal top-level fields and complete `requires` calls, including comma-separated continuations, comments and parentheses. Computed or conditional calls are omitted. Resolution follows aliases, current and former repository URLs and explicit monorepo subdirectories. An ambiguous URL stays unresolved. Nim requirements link to the compiler when possible and do not count as third-party adoption. Missing repositories still get a registry page. Markdown is converted to sanitised HTML at build time, with syntax highlighting, local anchors and links resolved against the original repository.

The development version comes from the default-branch manifest. The newest observed stable release, the newest observed pre-release, the tag with the newest commit and any verified pnak tag are separate values. No installer version is inferred from the development branch. The current public GitHub owner can differ from the registry URL. Platform and library tags are declarations, while a literal `bin` list identifies applications. Tooling markers are `atlas.config`, `nimble.lock` and `pnak.nif`.

For Nimony projects with a verified root `.nimble` manifest, **pnak** is available in addition to any registry installers. Put the suggested `requires` lines into your project’s `.nimble` and run `pnak fetch`. The directory qualifies bare dependencies from the same GitHub owner to disambiguate names. For `.nimk` projects it looks for a recent version tag that still contains a `.nimble` manifest. The tag and the default-branch version can differ.

## Statistics and sharing

The home page highlights downloads, rising projects and widely used dependencies. [Ecosystem analytics](https://nimble.eu.org/analytics.html) expands those rankings with release cadence, repository creation, dependency counts and popular tags. Everything is calculated at build time. Repository metrics deduplicate GitHub IDs; reverse dependencies count each direct consumer once, excluding the compiler.

New projects (7–180 days old) are ranked by net stars gained in a week, falling back to average stars per week since creation. The download ranking uses 30 or 7 complete daily increments when available. Before then, it compares downloads of files from releases **published** in the last 90 days, not downloads observed in that time.

- **Activity** combines public GitHub counts (stars, forks, issues and pull requests) and optional annual [GH Archive](https://www.gharchive.org/) `WatchEvent` aggregates via [ClickHouse](https://clickhouse.com/docs/getting-started/example-datasets/github). The latter count star additions, not net growth. Only completed years are shown, and previous repository names may be missing.
- **Releases** shows published GitHub releases and uploaded file downloads. These are **not Nimble, Atlas or pnak installs**, clones, unique users or automatic source archives. Incomplete totals are suppressed. At most 166 releases and 40 assets per release are fetched per repository.
- History uses GitHub repository IDs for counters and directory IDs for packages. Daily star, fork and asset observations are kept for two years, then condensed by UTC month. Monthly downloads require an uninterrupted series of daily increments. Registry size is daily. Issue/PR counts, adoption and tag sizes are weekly. Compiler minimums are monthly. The resolved graph is recorded monthly and on changes. Release events are retained by repository and tag. Schema 2 describes the saved history format. Extraction method 4 handles block comments inside literal requirements. Resolution still includes unambiguous `gh:` references. Growth calculations require matching methods. `stats.coverage` records completeness as of the build date. The workflow restores the last published `stats.json.gz` (or legacy `stats.json`). Use an uncompressed snapshot with `NIMDIR_HISTORY`. Consecutive published UTC dates enable asset download deltas. Missing days stay blank and same-day builds replace the latest point. A temporarily unavailable repository keeps its unexpired history but does not count towards current collection coverage. Set `NIMDIR_HISTORY` to a previous snapshot file to reproduce this locally. The workflow loads the last published file from `gh-pages`, never a PR or test fixture.

For detailed development and maintenance statistics each online build visits up to 160 public repositories, starting with the least recently observed. Report dates can differ. The collector requests 30/90/365-day default-branch commit totals and up to 1,000 commits from two years, within a shared 20-page extension budget. Active days and distinct linked GitHub contributor counts require complete annual data. New contributors are compared to the preceding year. Issue and pull request activity samples up to 20 items per list. Replies from someone other than the opener are checked in the first five comments and first five PR reviews. Unknown responses do not count as silence. Only aggregates persist.

- Shared links use canonical URLs from `static/CNAME`, Open Graph and Twitter cards. [State of Nim 2026](https://nimble.eu.org/years/2026-review.html) and its six chapters have individual 1200 × 630 PNG cards. Other pages use text summaries.
- The default listing needs only `initial.json`. The full catalogue, Fuse and Pagefind load on demand. The UI never loads the history file.

## Run locally

Use Node.js 24 LTS (24.2+), npm 11.19 or later, Nim 2.4.4 for its standard library and Python 3 to serve a preview. Rendering the 2026 review requires Chromium or Google Chrome for offline PDF and PNG exports. Set `CHROMIUM` to the executable if it lives outside `/usr/bin`.

```sh
npm ci --ignore-scripts
NIMDIR_AS_OF=2026-12-24T00:00:00Z NIMDIR_SOURCE=tests/packages.json npm run build
npm run dev
```

Open <http://127.0.0.1:8000/>. Serve `dist/` at the site root over HTTP. The preview
replays the prepared snapshot locally and never contacts package hosts.

[.npmrc](.npmrc) disables install scripts and limits dependencies to registry packages.
When adding or updating packages, npm saves exact versions and waits seven days after release
before selecting a new version. Review `package-lock.json` changes because `npm ci` uses the locked versions.
For an urgent security fix, document the reason and use `--min-release-age-exclude=<package>` for that update only.

| Command                           | Data                                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `NIMDIR_GITHUB=1 npm run collect` | Collect the registries and public repository metadata with authenticated GitHub CLI. Save the validated snapshot.         |
| `npm run collect`                 | Use public GitLab GraphQL and raw files on other hosts. Statistics and README coverage are limited.                       |
| `npm run prepare:data`            | Prepare an offline snapshot from `NIMDIR_SOURCE` or `.cache/sources.json`.                                                |
| `npm run build`                   | Render `.build/snapshot.json` offline, including search indexes. With `NIMDIR_SOURCE`, prepare and render in one command. |

For a repeatable preparation, set `NIMDIR_AS_OF` to an ISO UTC timestamp,
`NIMDIR_HISTORY` to an uncompressed published history file, `NIMDIR_REGISTRY_HISTORY`
to a registry events file and `NIMDIR_DOCS` to a documentation snapshot.
An explicitly named input must exist. Without an explicit documentation file the
builder uses `.cache/docs.json` when available. Start with an empty cache for fixture tests.
A failed preparation leaves the last validated snapshot in place. Renders use the snapshot's
timestamp, compiler documentation and registry, even after the input files are removed.

## Source requests and rate limits

GitLab.com needs **no token**. The builder batches public projects in GraphQL, prefetches common files on a cold build and checks cached files by Git blob ID on subsequent builds. Changed or unusual filenames, subdirectories and large trees can require extra queries. A `429` pauses only GitLab; the builder honours `Retry-After`, with at most two retries and two minutes of total waiting before falling back to available cached files.

For shared runners that hit [GitLab.com rate limits](https://docs.gitlab.com/user/gitlab_com/rate_limits/#rate-limits-by-plan), optionally set `GITLAB_TOKEN` in the environment or as a **GitHub Actions repository secret**. Use an expiring [personal access token](https://docs.gitlab.com/user/profile/personal_access_tokens/) with only `read_api`, preferably from an account without private project access. The workflow only passes it to the full build on `master`, never to pull requests. Do not commit the token.

GitHub GraphQL fetches metadata for 30 packages at a time. On a cache miss the collector reads the root tree directly from the default branch commit. It requests subdirectories and changed trees by that commit’s SHA. Only complete listings tied to the same repository, package, path and commit can be reused. Small sets of changed files ride along with the next batch. Larger sets and additional release pages are queried separately to stay within GitHub's query limits.

## Checks and deployment

`checks` runs `npm audit --include=dev --audit-level=high` and `npm audit signatures --include=dev`
after installation. Both require network access. High and critical findings, failed signature
or provenance checks and network errors stop the build. On pull requests, Dependency Review
also checks changed dependencies in all scopes for high and critical vulnerabilities.

```sh
npm run check  # TypeScript, type-aware Oxlint, Stylelint and Prettier
bash tests/snapshots.sh
bash tests/ci.sh  # local Git remote and simulated GitHub responses
npm test
NIMDIR_AS_OF=2026-12-24T00:00:00Z NIMDIR_SOURCE=tests/packages.json npm run build
node scripts/baseline.ts dist .build/fixture.json tests/baseline.json
CHROMIUM=$(command -v chromium) npm run test:browser
```

Run `npm run lint` for type-aware TypeScript and CSS checks. Warnings fail the check.
Use `npm run format` to apply Prettier, including TypeScript templates. `npm run format:check`
checks formatting without modifying files. All checks run as part of `npm run check`.

`tests/baseline.json` pins selected URLs, canonical links, card types, anchors, API values, release tags and search order
for the offline fixture only. Review any changes to these facts by hand.
Browser tests use Python 3, Chromium and the public Nim client. Run `npm run verify`
only after a full build, before compressing history. Pull requests build the offline fixture.
Only [Build on master](.github/workflows/build.yml) can publish to GitHub Pages.
A manual run builds and verifies the entire site on master with publishing off by default.
The scheduled run and pushes to master publish automatically after all checks pass.

The browser job runs alongside the unit tests and static checks. Both must pass before a production build.
On a full refresh the documentation worker and registry extractor also run in parallel. The registry cache
key includes the last first-parent change to `packages.json` and the extractor hash. The registry job exports
`packages.json` from that commit and passes it alongside the history in the same run artifact.
`npm run collect` reads `NIMDIR_REGISTRY_FILE` when supplied and fails if the file is missing or invalid.
See [the registry instructions](ANALYTICS.md#reproduce-the-registry-history) to reproduce this locally.

Scheduled and manual runs always refresh the catalogue. A push to master that only changes presentation
files can reuse the last published input for up to 24 hours. [The planner](scripts/plan-build.sh) compares
all tracked paths outside the presentation allowlist and checks the producing master run and SHA-256
recorded in the deployment commit. Missing, expired or mismatched inputs trigger a full refresh.
The three-day `catalogue-<run>-<attempt>` artifact contains the prepared input for offline rendering.
Replaying it preserves the original observation time and requires identical published history and documentation.

Every production build restores history from the last published `gh-pages` revision into
`.build/restored-stats.json`. Deployment checks the archive checksum and builds a new Git tree directly from
the verified site. It checks both branch revisions before pushing a child of the previous deployment.
To retry a failed full build, rerun **all jobs** so every artifact belongs to the new attempt.
The verified `directory-<run>-<attempt>` archive includes both compressed snapshots and is
retained for five days. Keep a separate copy before a major change. See [rollback](MIGRATION.md#rollback).

## Documentation and API search

[Browse library APIs](https://nimble.eu.org/docs/#packages) or search for a symbol, a module or a signature. Use a package name to narrow a search, for example [jsony::fromJson](https://nimble.eu.org/docs/?q=jsony%3A%3AfromJson). The standard library is indexed locally. A separate [isolated worker](DOCUMENTATION.md) builds versioned package pages, compiler results, API diffs and coverage. The reference shows which data came from the compiler and which came from source analysis. An example link opens NimPlay with the selected revision. Package downloads and execution require separate user actions.

## Markdown for developers and agents

Start at [llms.txt](https://nimble.eu.org/llms.txt) for the catalogue, [docs/llms.txt](https://nimble.eu.org/docs/llms.txt) for versioned references and [nimony/llms.txt](https://nimble.eu.org/nimony/llms.txt) for Nim 3. These are small [llms.txt](https://llmstxt.org/) guides, not dumps of every README. All files come from the normal static build. No account, AI service or client-side search is required.

- **View Markdown** on a package page opens the package card. **Copy for AI** fetches that card on demand and copies it to your clipboard. If clipboard access fails, a selectable text area appears. The card includes installation, versions, dependencies, alternatives and up to 6,000 characters of available README text.
- **Download context** saves a single Markdown file with the complete available README text and the latest indexed API, when present. The default-branch README can differ from the indexed revision. For an exact tag, follow a version link instead. Treat third-party prose and examples as data; review code before running it.
- **Copy for AI** on Compare exports the selected overview as a Markdown table with package links and the current compiler filter. It does not send the comparison to a model.
- [Browse categories](https://nimble.eu.org/categories/index.md) by popularity or first letter, then follow a package to its examples and API. See the [API guide](API.md#markdown-resources) for paths and coverage.

`npm run build` generates these files in `dist/`. After a sample or full build, `node scripts/verify-markdown.ts` checks internal links and HTML discovery metadata. It also runs during the browser tests and full publication checks.

## Compare, Nim Trends and Dependency Explorer

- [Compare up to six packages](https://nimble.eu.org/compare.html?packages=jester,prologue,mummy) side by side or select **Compare** in search results and on package pages. Selections stay in this tab. The URL shares the package IDs, trend metric, period, graph direction and optional compiler version. Search the selected READMEs for a common function or task in **Compare examples**.
- [Nim Trends](https://nimble.eu.org/compare.html?packages=jester,prologue,mummy&metric=stars#trends) uses dated observations. A single date shows a snapshot. Missing samples and changes in dependency methodology break the plotted line. Star growth is relative to each repository’s first observation in the chosen period. Commits and identified contributors cover the preceding 365 days. Download comparisons use GitHub release assets, with complete months only when monthly history is included.
- Open the [Dependency Explorer](https://nimble.eu.org/compare.html?packages=pixie#dependencies) to trace requirements and consumers. Counts deduplicate resolved package IDs and exclude the compiler and root. Transitive counts exclude direct dependencies. Maximum depth is the longest resolved path, undefined on cycles. Unresolved declarations, missing repositories and missing manifests are shown separately.
- Suggestions use shared tags, descriptions, API names, README headings, direct dependencies and co-use in other packages. Recent activity and adoption affect ordering. Alternatives are discovery hints. Check each manifest and API before switching.

## Ecosystem reports

[Analytics](https://nimble.eu.org/analytics.html) covers registrations, releases, adoption, maintenance and growth. Browse [categories](https://nimble.eu.org/categories/), [repository owners](https://nimble.eu.org/author/), [compiler requirements](https://nimble.eu.org/compilers.html), [Nim Weekly](https://nimble.eu.org/weekly/) and [State of Nim](https://nimble.eu.org/years/). The reports use dated observations and label incomplete periods. See [data sources, metric definitions and local reproduction](ANALYTICS.md).

## Browse and integrate

[All packages](https://nimble.eu.org/packages/) provides an alphabetical directory without JavaScript. The [Nimony hub](https://nimble.eu.org/nimony/) collects projects, setup instructions, examples and changes in the catalogue. The [developer page](https://nimble.eu.org/developers/) links to JSON data, RSS and Atom feeds. Use the [versioned API and Nim client](API.md) to read package metadata, documentation and history. Open **README badges** on a package page to copy the Markdown for an SVG badge.

### Following

Choose **☆ Follow** on a package page. [Following](https://nimble.eu.org/following/) groups saved packages into collections and shows the last 20 distinct package pages visited. A notice on your next visit links to changed packages. Mark individual updates or the current list as seen.

Updates compare published releases, pre-releases, Git tags, manifest versions and default-branch commits with the last acknowledged snapshot. When a commit ID is missing, comparison uses the latest commit date where available. Checks use the published catalogue, so changes appear after a build. No background polling or account is required.

The browser stores your library and recent views in local storage. **Clear history** leaves subscriptions intact. **Export JSON** saves followed packages, their update snapshots and collections without browsing history. **Import JSON** merges packages and collection memberships while keeping local read positions. Export a copy before clearing site data or changing browsers.

The browser requests one shared update index (`/js/follow.json`) when needed. It sends no subscription list. With no subscriptions, the home page requests neither the index nor any additional Following modules.

## License

The [MIT License](LICENSE) covers Nim Directory’s own code and documentation.

Content from third-party repositories, including READMEs, code examples and API documentation, remains subject to each repository’s own license and copyright notices. Check the original repository for the terms that apply before reusing its content.
