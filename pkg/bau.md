# bau

> A modern build tool for Nim

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/bau.html)

[Repository](https://github.com/bitstormFA/bau) · [Manifest](https://github.com/bitstormFA/bau/blob/HEAD/bau.nimble)

## Installation

Nimble: `nimble install bau` · Atlas: `atlas use bau`

## Metadata

- License: MIT
- Owner: bitstormFA
- Author: bitstorm &lt;bitstorm@tutanota.com>
- Stable release: v0.5.3
- Latest tag: v0.5.3
- Development manifest: 0.5.3
- Requires Nim: >=2.2
- Last commit date: 2026-05-23
- Stars: 2
- Documentation: unavailable

Tags: [nim](https://nimble.eu.org/categories/nim.md), [build](https://nimble.eu.org/categories/build.md), [cli](https://nimble.eu.org/categories/cli.md), [dependencies](https://nimble.eu.org/categories/dependencies.md), [packaging](https://nimble.eu.org/categories/packaging.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >=2.2](https://nimble.eu.org/pkg/nim.md)
- [parsetoml >=0.6.0](https://nimble.eu.org/pkg/parsetoml.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/bau/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/bau.json) · [versions](https://nimble.eu.org/api/v1/packages/bau/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/bau/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/bau/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/bau/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/bau/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=bau,nasher,ttop,dhbp)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[bau](https://nimble.eu.org/pkg/bau.md) | Selected | v0.5.3 | >=2.2 | MIT | 2026-05-23 | 0
[nasher](https://nimble.eu.org/pkg/nasher.md) | #build | 1.2.3 | >= 2.0.14 | MIT | 2026-12-09 | 0
[ttop](https://nimble.eu.org/pkg/ttop.md) | #cli | v1.8.1 | >= 2.4.4 | MIT | 2026-12-15 | 0
[dhbp](https://nimble.eu.org/pkg/dhbp.md) | #build | — | >= 2.2.2 | MIT | 2026-01-31 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/bitstormFA/bau/blob/HEAD/Readme.md)

```text
Bau

Bau is a modern build tool for Nim projects: one declarative project manifest,
explicit build targets, reproducible dependencies, cached workflows, and the
same operations available from the CLI or AI tools through MCP.

It is short for Baumeister, and its job is to make a Nim project easier to
understand, repeat, automate, and publish.

Why Bau Instead Of Nimble?

Nimble is primarily a package manager with build behavior embedded in NimScript.
Bau keeps the build model explicit:

- Declarative project manifest: bau.toml describes package metadata,
targets, profiles, features, dependencies, tasks, docs, cache, toolchain, and
policy without executing project code to discover intent.

- Reproducible dependency state: Bau delegates fetching to Atlas, then
records the resolved graph, source identity, exact revisions, and checksums in
bau.lock.

- Explicit build shape: build a named Target, under a named Profile,
with selected Features. No more hidden conditionals deciding what a build
means.

- Incremental work that is inspectable: target fingerprints explain whether
compilation is fresh, while task cache entries can restore declared workflow
outputs locally or from a shared cache.

- Build scripts without manifest magic: pre-compilation scripts can generate
files and emit bau:: directives, but the project manifest stays static and
reviewable.

- Workspace support: a workspace root coordinates member projects, shared
defaults, catalogs, governance, and one dependency lock.

- Tool-friendly operations: the CLI and MCP server are command surfaces over
the same Bau operations, so humans and coding agents can run the same build,
dependency, metadata, graph, affected, and cache workflows.

- Reviewable Nimble conversion: bau convert statically translates
deterministic Nimble metadata and literal automation; bau tailor separately
discovers missing executable targets from source.

Install From Source

Prerequisites:

- Nim >= 2.2

- parsetoml

- Atlas when syncing dependencies

Build Bau from this repository:

nimble install parsetoml
nim c --path:src -o:build/dev/bau src/bau.nim

Then call build/dev/bau, move it onto your PATH, or install it with your
usual local tool setup.

Quick Start

Create a new binary project:

bau new myapp
cd myapp
bau deps sync
bau check
bau test
bau run

Create a library:

bau new mylib --lib
cd mylib
bau deps sync
bau test
bau doc --open

Convert an existing Nimble project:

bau convert --dry-run
bau convert
bau deps sync
bau tailor --check
bau check --all-targets
bau test

If bau tailor --check reports missing executable targets:

bau tailor --write
bau check --all-targets

A Small bau.toml

[package]
name = "myapp"
version = "0.1.0"
description = "A Nim application"
license = "MIT"
edition = "2026"

[build]
kind = "bin"
source = "src"
main = "src/myapp.nim"
output = "myapp"

[profile.dev]
flags = ["--debugInfo:on"]
gc = "orc"

[profile.release]
flags = ["--opt:speed", "--passC:-O3"]
gc = "orc"

[dependencies]
parsetoml = ">=0.6.0"

The manifest is the project intent. bau.lock records resolved dependency
state. build/ contains generated outputs such as binaries, fingerprints, task
cache entries, docs, and package manifest outputs.

Everyday Commands

bau build
bau build --profile release
bau build --features db
bau run -- --help
bau test
bau test --full
bau check --all-targets
bau doc --open
bau fmt
bau lint
bau ci

Dependency work:

bau add jsony --version ">=1.1.0"
bau deps sync
bau deps lock
bau deps sync --locked
bau deps sync --frozen
bau deps verify
bau deps update
bau query why jsony

Introspection and automation:

bau metadata --json
bau graph --format json
bau affected list --since origin/main --json
bau affected test --since origin/main
bau explain
bau cache explain docs --json
bau compile-commands --profile release --features db

Publication:

bau bump --patch
bau package --list --dry-run
bau publish --dry-run

Features And Optional Dependencies

Features activate optional capabilities and optional dependencies:

[dependencies]
sqlite = { version = ">=3.0", optional = true }

[features]
default = ["cli"]
cli = []
db = ["dep:sqlite"]

Use them from the CLI:

bau build --features db
bau test --features db
bau build --no-default-features --features db
bau build --all-features

Enabled features become Nim defines, including a namespaced form such as
-d:bauFeature_db.

Cached Tasks

Tasks are named workflow steps. When a task declares inputs and outputs, Bau can
cache and restore the outputs:

[[tasks]]
name = "site"
cmd = "nim r tools/site.nim"
inputs = ["docs/**/*.md", "tools/site.nim"]
outputs = ["build/site"]
cache = true

bau task site
bau cache explain site
bau cache explain site --json

Target compilation uses fingerprints; task output reuse uses task cache
entries. Bau keeps those mechanisms separate so cache explanations stay honest.

Task cache entries restore outputs only for tasks that run project commands with
cmd; tasks that delegate to built-in operations use those operations' own
freshness or validation behavior.

Root task arguments are part of the task cache identity, so different argument
lists restore different cached outputs.
Execution shape and declared inputs are task cache identity; cache transport
policy is not.
Cache location and read/write settings do not change that identity; they only
control where and whether Bau may restore or publish cached outputs.
Remote cache reads participate in task output restoration. Remote cache writes
are secondary side effects when cache writes are enabled.
If declared outputs are newer than declared inputs, Bau may skip the task as
locally fresh without restoring a Task Cache Entry.
bau task <name> --force bypasses restoration and local freshness for that run
without changing the task cache identity.

Build-script directive caching is internal target-planning state, not a task
cache entry.

Shell tasks are ordinary execution by default. A task that delegates to a
built-in operation inherits that op
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/bau/context.md)
