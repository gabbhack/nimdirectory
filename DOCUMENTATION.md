# API reference

The directory publishes static documentation at `/docs/`. Browse a package, choose a version and open a module to see the exported symbols. The source link goes to the captured commit and line. A module example opens in NimPlay on request, with the selected revision for registry packages. A standard library example uses the displayed compiler. For Nim 2.2.4 the closest available NimPlay release is 2.2.16, identified on the link. Review code before running it.

Search the current index by symbol (`parseJson`), package (`pixie::newImage`), declaration (`type:JsonNode`, `proc:parse`), module (`module:strutils`) or signature fragments (`string -> JsonNode`). Results link to individual overloads. Nim-style matches take priority, ignoring underscores and case after the initial letter. The signature filter matches text in the argument and return portions of a declaration. It does not resolve type aliases or generic substitutions.

## Reading the results

- **Compiler documentation** comes from `nim jsondoc --project --docCmd:skip`. The library's own comments are rendered as plain text. An exported symbol counts toward coverage when it has a nonempty description.
- **Source index** means the builder extracted literal exported declarations and nearby `##` comments. This includes Nimony source and the standard library. The parser can miss conditional code, macro expansions, re-exports, inferred types and complex multiline declarations. The resulting coverage describes the detected declarations.
- **Build failed** shows a diagnostic when neither path produced a publishable result. Unprocessed packages keep their external documentation links when available.
- **Builds** separates compiler documentation, compilation of the library entry point, and running one detected test entry point. The worker uses Nim 2.4.4 and 2.2.4 on Linux amd64. It does not install dependencies, native resources or build hooks. A failed operation may indicate a missing dependency. “Not run” means there is no evidence for that operation. Nimony support is currently indexed from source only.
- **API diff** compares a version to the previous captured version with declarations, pairing unchanged overloads first. For the oldest available reference, both HTML and Markdown show changes from that version to the newest captured revision if the latter has declarations. This may be a forward comparison to `devel` even on `latest`. The diff includes manifest requirements and flags possible incompatibilities. Changes of compiler or extraction method can affect signatures.

`/docs/<id>/latest/` selects the highest available numeric tag with a usable reference, falling back to the default branch. The version picker links to exact versions and `devel`. The version index lists every module. Expanding **All modules** on a declaration page fetches the list from that index. The index link also works with JavaScript disabled. Compare the displayed commit with the package metadata if the repository has changed recently. `/js/symbols.json` contains the resulting current API index with `id`, `module`, `kind`, `name`, `signature` and `url` per declaration.

## Building the index

Preparation scans the installed Nim standard library and loads `NIMDIR_DOCS` or the optional `.cache/docs.json` snapshot. Rendering uses the validated data in `.build/snapshot.json`. It never invokes a compiler on downloaded code. Static HTML works without a JavaScript runtime. Interactive searches load the index on demand.

On a full refresh on master, **Build** runs **Package documentation** alongside the checks and the registry extractor. All jobs must succeed before rendering. The worker restores published versions from `docs-snapshot.json.gz` and collects metadata on a cold start. Its `docs-<run>-<attempt>` artifact supplies `docs.json` to the full build. A metadata cache can speed up scheduling. Each production run restores published documentation independently. Presentation-only replays skip the worker and verify that the input matches the published documentation and history. Pull requests use the local fixture and installed standard library.

The worker verifies each public GitHub repository’s identity and visibility before retrieving blobs. It selects up to 45 libraries by resolved direct dependents and stars plus five popular Nimony projects. It checks their default branches and two recent numeric tags. The three-revision limit applies to work per run. Earlier numeric versions stay published for as long as the package and repository identity match, so links to those versions continue to work. Review growth in the publication size report before changing this policy. A failed update keeps the last usable reference. The warning belongs to the affected version and clears when it returns to the cached commit or updates successfully. Packages with diagnostics alone appear separately in the directory. A full build must include package APIs and follow a symbol link to an actual declaration for every indexed package.

Run these commands on a disposable Linux amd64 machine with Docker, Node 24, Nim 2.4.4 for the local standard library, authenticated `gh`, installed npm dependencies and a populated source cache.

```sh
node scripts/docs-worker.ts
NIMDIR_SOURCE=.cache/sources.json npm run build
```

The scheduler runs on the host. Each compile, documentation or test command gets a separate non-root container with a digest-pinned image, no network, no credentials, no extra capabilities and no writable host mount. The worker mounts only regular Nim source files read-only. Scratch space is a 96 MiB tmpfs. Each command has one CPU, 512 MiB of memory, 64 processes and a 45-second timeout. The host bounds the child process output and validates JSON records before rendering. Keep this workflow on ephemeral runners. Compile-time code can execute even with runnable examples disabled.

The worker processes at most 500 regular source files and 8 MiB per revision, with 512 KiB per file. It discards executable bits and skips symlinks and submodules. If the combined files exceed the budget, the worker omits the optional test suite and applies the same limits to the remaining sources.

The worker accepts a conventional root module named after the package in the project root, literal `srcDir` or `src/`. A test entry is one of `tests/test.nim`, `tests/testall.nim`, `tests/t<name>.nim` or `tests/test_<name>.nim`. To bound the shared browser index, a revision with more than 5,000 symbols or 4 MiB of rendered reference data receives a diagnostic. When increasing those limits, check the size of the full site and the on-demand search index first.
