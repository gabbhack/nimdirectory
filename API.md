# Nim Directory API v1

The [developer page](https://nimble.eu.org/developers/) links to the current snapshot. Read UTF-8 JSON with a regular HTTP GET. The base URL is `https://nimble.eu.org/api/v1/`. The files refresh with each successful directory deployment. No account, API key, pagination or query language is required.

```sh
curl -fsS https://nimble.eu.org/api/v1/packages/pixie.json
nim c -d:ssl -r client/nimdirectory.nim pixie
```

The [Nim client](client/nimdirectory.nim) exports `packageInfo(id, origin)` and returns a `JsonNode`. The optional origin defaults to `https://nimble.eu.org`. For a local build, pass e.g. `http://127.0.0.1:8000` as the second argument. Network, HTTP and JSON errors propagate to the caller.

## Discover resources

| Path                        | Response                                                                                                                                                                                                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages.json`             | Array of package summaries. Use the exact case-sensitive `id` to construct paths. Names and aliases can be ambiguous.                                                                                                                          |
| `tags.json`, `authors.json` | Arrays of categories and repository owners. Each row has `name`, `slug`, `url`, a `packages` array of IDs and counts for `repositories`, `active90`, `active365`, `stars`, `dependents` and `influence`. An owner may have a `firstSeen` date. |
| `authors/<slug>.json`       | One owner record. Take the slug from the index, including for non-GitHub owners.                                                                                                                                                               |
| `analytics.json`            | Object with UTC `day`, collection `coverage`, aggregate `periods`, `registry` history, release `months` and `compilers`. See [metric definitions](ANALYTICS.md).                                                                               |

A summary includes identity (`id`, `name`, `aliases`), text (`description`, `license`, `tags`), origin (`repository`, `owner`, `registered`), flags (`unlisted`, `archived`, `nimony`, `hasManifest`), `updated`, `stars`, development `version`, stable release tag `stable`, declared `requiresNim`, `docs`, `docStatus`, percentage `coverage` and counts of `examples` and direct `dependents`. `nimony` records declared support. The fields `declaredDirect`, `resolvedDirect` and `unresolvedDirect` count distinct non-compiler requirements, resolved packages and unresolved references. They are null when no manifest was read. Repository owners can differ from manifest authors.

## Read a package

Use `packages/<id>.json` for a summary plus `author`, `platforms`, `kind`, `commit`, the `manifest` URL, literal `requires` strings and the `builds` array. A build identifies its version, commit, compiler and platform. Treat `docs`, `compiled` and `tests` separately. A missing result means the step was not observed. Documentation status can be `full`, `source`, `failed`, `external` or `unavailable`. [Documentation coverage and build limitations](DOCUMENTATION.md) explain the scope.

Each of the following files lives under `packages/<id>/`.

| File                | Shape                                                                                                                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `versions.json`     | Object with `development`, `stable`, `prerelease`, latest `tag`, `pnakTag`, `docs` and `releases`. Documentation entries have version, commit, HTML `url`, `markdown` path, status and coverage. Releases include a tag, date, pre-release flag and optional URL and asset downloads. |
| `dependencies.json` | Array of direct requirement records. Keep the original `text` when a target `id` could not be resolved. This list can include the compiler.                                                                                                                                           |
| `dependents.json`   | Array of direct consumer records identified by `id`. Compiler constraints are excluded.                                                                                                                                                                                               |
| `examples.json`     | README examples with `id`, `package`, `code`, `imports` and a relative `url`. Treat the code as untrusted input.                                                                                                                                                                      |
| `symbols.json`      | Latest indexed symbols with package `id`, `name`, `kind`, `module`, `signature` and relative `url`. An empty index does not establish the absence of an API.                                                                                                                          |
| `statistics.json`   | Snapshot with `day`, `repositoryId`, `adoption`, `points`, `monthly`, `weekly`, sampled `maintenance`, `development` and `package` history.                                                                                                                                           |

Dates are UTC `YYYY-MM-DD`. Daily `points` and older `monthly` rows contain `[date, stars, asset downloads during period, forks]`. Repository `weekly` rows contain `[date, open issues, open pull requests]`. Repository `development` samples contain `[date, commits over 365 days, contributors over 365 days or null]`. Within `package`, `weekly` rows contain `[date, direct dependents, active repositories, outside owners, method]` and `graph` rows contain `[date, resolved dependency IDs, method]`. Compare growth only within the same extraction method. Method 4 recognizes literal requirements around nested block comments. It keeps method 3’s resolution of unambiguous `gh:owner/repository` references and excludes the compiler. The history schema stays at version 2. Asset downloads measure GitHub release files. Package installation counts are unavailable.

Expect missing fields, nulls and empty strings for unavailable metadata. A missing resource can return an HTML 404 page. Check the HTTP status before decoding. Resolve root-relative URLs against the site origin. Consumers should tolerate additional fields and cache responses between publications.

An empty manifest counts as read (`hasManifest=true`, `declaredDirect=0`). A 404 for every candidate filename confirms absence. With no readable copy, both absence and lookup failure yield `hasManifest=false` and null dependency counts.

After a lookup failure the package may show the last available manifest. For a cached copy, `cachedManifestAt` gives its last successful lookup in UTC, or `null` if the old cache has no timestamp. The field is absent for a fresh manifest. Only fresh manifests contribute to manifest coverage and new graph observations. When a consumer's manifest lookup fails, affected libraries with existing history defer their next weekly sample. These include dependencies from past observations and any cached copy, even if the two agree.

## Markdown resources

The package detail JSON (`/api/v1/packages/<id>.json`) includes `markdown` and `context` paths relative to the origin and an `alternatives` array of `{id, reason}`. Suggestions use the same ranking as the HTML directory. They are not verified substitutes. Fetch the suggested IDs individually to compare release, maintenance, requirements and documentation evidence.

| Site path (outside `/api/v1/`)                    | Contents                                                                                                                                                                                                                                                                         |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/llms.txt`, `/docs/llms.txt`, `/nimony/llms.txt` | Entry points for the directory, API references and Nim 3.                                                                                                                                                                                                                        |
| `/developers/index.md`                            | How to query the static API.                                                                                                                                                                                                                                                     |
| `/pkg/<id>.md`                                    | Package summary, installation, dependencies, alternatives, README excerpt and links.                                                                                                                                                                                             |
| `/pkg/<id>/context.md`                            | One-file download including available README text and one indexed API revision, if hosted.                                                                                                                                                                                       |
| `/examples/<id>.md`                               | README code blocks with source and permalinks. Only generated when `examples` is positive.                                                                                                                                                                                       |
| `/docs/index.md`, `/docs/<id>/<version>/index.md` | Indexed revisions, modules, build results and the same API diff as the HTML reference. The oldest indexed version can show a forward comparison. Follow the links to module Markdown for comments, examples, signatures and source lines. `std` identifies the standard library. |
| `/categories/index.md`, `/categories/<slug>.md`   | Popular topics, alphabetical lookup and package lists. Use the `slug` from `tags.json`.                                                                                                                                                                                          |
| `/nimony/index.md`, `/analytics.md`               | Nimony projects and ecosystem metrics.                                                                                                                                                                                                                                           |

For exact-version documentation, use `docs[].markdown` from `versions.json`, not the current symbol index. `latest` is a reference selection, not necessarily the stable release. A failed revision may contain diagnostics only. A page with a Markdown equivalent advertises it using `rel="alternate" type="text/markdown"`; `rel="describedby"` identifies its nearest guide. All are regular HTTP GETs.

```sh
curl -fsS https://nimble.eu.org/llms.txt
curl -fsS https://nimble.eu.org/pkg/jsony.md
curl -fsS https://nimble.eu.org/api/v1/packages/jsony/versions.json
```

## Feeds and badges

Append `.xml` for RSS or `.atom.xml` for Atom to `/feed`, `/feed/packages`, `/feed/releases`, `/feed/nimony` or `/feed/weekly`. Use `/feed/pkg/<id>`, `/feed/tag/<slug>` and `/feed/author/<slug>` for a subscription to one package, category or repository owner. A feed contains up to 40 recent entries. When several packages share a repository ID and release tag, combined feeds list that release once. Each package feed keeps its own entry.

Package pages provide copyable Markdown for `/badge/<id>/<metric>.svg`. Metrics are `version`, `used`, `nim`, `docs`, `coverage`, `dependencies` and `builds`. The build badge only lists compilers with a successful compilation at the current commit.

```markdown
[![Nim Directory](https://nimble.eu.org/badge/jsony/version.svg)](https://nimble.eu.org/pkg/jsony.html)
```
