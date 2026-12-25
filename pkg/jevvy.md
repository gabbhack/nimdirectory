# jevvy

> Run CSV rows through Jev with YAML-defined questions

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/jevvy.html)

[Repository](https://github.com/aboisvert/jevvy-nim) · [Manifest](https://github.com/aboisvert/jevvy-nim/blob/HEAD/jevvy.nimble)

## Installation

Nimble: `nimble install jevvy` · Atlas: `atlas use jevvy`

## Metadata

- License: Apache-2.0
- Owner: aboisvert
- Author: Alex Boisvert
- Stable release: v0.1
- Latest tag: v0.1
- Development manifest: 0.1.0
- Requires Nim: >= 2.2.12
- Last commit date: 2026-09-30
- Stars: 0
- Documentation: unavailable

Tags: [csv](https://nimble.eu.org/categories/csv.md), [jev](https://nimble.eu.org/categories/jev.md), [ai](https://nimble.eu.org/categories/ai.md), [classification](https://nimble.eu.org/categories/classification.md), [probability](https://nimble.eu.org/categories/probability.md), [llm](https://nimble.eu.org/categories/llm.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.12](https://nimble.eu.org/pkg/nim.md)
- [https&#58;//github.com/aboisvert/jev-nim-client#head](https://nimble.eu.org/pkg/jev_nim_client.md)
- [https&#58;//github.com/Araq/malebolgia](https://nimble.eu.org/pkg/malebolgia.md)
- [yaml](https://nimble.eu.org/pkg/yaml.md)
- [results](https://nimble.eu.org/pkg/results.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/jevvy/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/jevvy.json) · [versions](https://nimble.eu.org/api/v1/packages/jevvy/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/jevvy/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/jevvy/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/jevvy/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/jevvy/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=jevvy,openparser,tabby,threecode)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[jevvy](https://nimble.eu.org/pkg/jevvy.md) | Selected | v0.1 | >= 2.2.12 | Apache-2.0 | 2026-09-30 | 0
[openparser](https://nimble.eu.org/pkg/openparser.md) | #csv | 0.4.0 | >= 2.2.10 | MIT | 2026-12-22 | 42
[tabby](https://nimble.eu.org/pkg/tabby.md) | #csv | 0.6.0 | >= 1.6.0 | MIT | 2026-05-25 | 0
[threecode](https://nimble.eu.org/pkg/threecode.md) | #ai | 0.9.3 | >= 2.0.0 | MIT | 2026-12-23 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/aboisvert/jevvy-nim/blob/HEAD/README.md)

```text
jevvy

Run CSV rows through Jev with YAML-defined questions. Each row becomes JSON state sent to the TypeSafe cloud API or a local Ollama decision endpoint; results are written as extra CSV columns.

Licensed under the Apache License, Version 2.0.

Usage Requirements

- jevvy binary (build from source or a release artifact under out/)

- TypeSafe (default): TYPESAFE_API_KEY from your TypeSafe.ai account

- Ollama: Ollama v0.35+ with a System One model (for example ollama pull nimble); no TypeSafe API key

Download

Download MacOS/Linux binaries from the releases page.

Quick Start

Create myfile.yaml (see Configuration), export your API key, and run:

export TYPESAFE_API_KEY=your-key-here
jevvy --input myfile.csv

Local Ollama:

jevvy --provider ollama --input myfile.csv

CLI Usage

jevvy --input PATH [--config PATH] [--output PATH] [--concurrency N] [--model NAME] [--max-retries N] [--provider typesafe|ollama] [--base-url URL]

Flag | Description

--input | Input CSV path (required)

--config | YAML config (default: {input stem}.yaml)

--output | Output CSV (default: {input stem}-out.csv)

--concurrency | Override YAML concurrency (in-flight HTTP requests)

--model | Override YAML model

--max-retries | Override YAML max_retries (0 disables retries on transient API errors)

--provider | Override YAML provider: typesafe (default) or ollama

--base-url | Override YAML base_url and provider env defaults

Row order: Output keeps input order. With concurrency > 1, Jev calls overlap, but rows are written in FIFO order.

Retries: Per-row Jev calls retry transient failures (429, 529, 5xx, connection errors) with exponential backoff (defaults match the Scala tool: 3 retries, 500 ms initial delay, 8 s cap). Tune with YAML max_retries or --max-retries. The Nim client applies a slightly different jitter shape than the Scala SDK; behavior is otherwise aligned.

Exit code 1 if any row fails or config/IO errors occur.

Environment variables

TypeSafe (default provider)

Variable | Description | Default

TYPESAFE_API_KEY | API key from your TypeSafe account | (required for TypeSafe)

TYPESAFE_BASE_URL | TypeSafe API base URL | https://api.typesafe.ai

TYPESAFE_DEFAULT_MODEL | Default model when YAML model and --model are unset | jev-latest

Ollama (--provider ollama or YAML provider: ollama)

Variable | Description | Default

OLLAMA_HOST | Ollama base URL | http://127.0.0.1:11434

OLLAMA_DEFAULT_MODEL | Default model when YAML model and --model are unset | nimble

OLLAMA_API_KEY | Optional bearer token | (unset)

See the Ollama decision guide.

Configuration

YAML defines batch settings and Jev questions (noul, choice, score). See docs/yaml-configuration.md.

Runnable configs: examples/.

Examples

Scenario | Type | Files

Support triage | choice | support-triage.{csv,yaml}

Content moderation | noul | content-moderation.{csv,yaml}

Lead scoring | score | lead-scoring.{csv,yaml}

just example-triage
just example-moderation
just example-lead-scoring

Dev Requirements

- Nim ≥ 2.2.12

- Atlas (vendored deps under deps/)

- OpenSSL (-d:ssl for HTTPS)

- TYPESAFE_API_KEY (TypeSafe runs only; not required for Ollama)

- just (optional)

Major Dependencies

- Jev access is via jev-nim-client.

- Parallelism from Malebolgia.

- HTTP concurrency uses asyncdispatch through jev-nim-client

Setup

atlas replay           # check out pinned deps/ from atlas.lock and write nim.cfg

Dependency versions are pinned in atlas.lock. After changing jevvy.nimble requirements, run atlas install, then refresh the lock with atlas pin. Use atlas changed to see drift from the lock file.

Development

just test              # or: nimble test
just run               # CLI help
just build             # out/jevvy

Run an example (with .env or exported key):

just example-triage

Or:

nim r -d:ssl --threads:on --path:src src/jevvy.nim -- --input examples/support-triage.csv

Release

Bump VERSION, then:

just release

Produces out/jevvy-osx-arm64-v<VERSION>-bin and/or out/jevvy-linux-x64-v<VERSION>-bin (see just release for platform rules). Linux cross-build uses docker/linux.Dockerfile.

Related links

- TypeSafe AI / Jev documentation

- jev-nim-client

- Malebolgia
```
