# nimony\~nim-nation\~tome

> TOML 1.0 parser, writer and typed codec for Nimony

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/nimony~nim-nation~tome.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/nim-nation/tome) · [Manifest](https://github.com/nim-nation/tome/blob/HEAD/tome.nimk)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/nim-nation/tome#v0.1.0"
```

## Metadata

- License: MIT
- Owner: nim-nation
- Author: nim-nation
- Latest tag: v0.1.0
- Development manifest: 0.1.0
- Requires Nim: >= 0.6.5
- Last commit date: 2026-12-10
- Stars: 0
- Documentation: unavailable

Tags: [nim](https://nimble.eu.org/categories/nim.md), [nim3](https://nimble.eu.org/categories/nim3.md), [nimony](https://nimble.eu.org/categories/nimony.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 0.6.5](https://nimble.eu.org/pkg/nim.md)
- [https&#58;//github.com/nim-nation/lattice#v0.1.1](https://nimble.eu.org/pkg/nimony~nim-nation~lattice.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome/dependents.json)

## API and examples

[README examples (3)](https://nimble.eu.org/examples/nimony~nim-nation~tome.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~tome/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~nim-nation~tome,nimony~nim-nation~yurt,nimony~nim-nation~vessel,nimony~nim-nation~folio)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~nim-nation\~tome](https://nimble.eu.org/pkg/nimony~nim-nation~tome.md) | Selected | — | Nimony >= 0.6.5 | MIT | 2026-12-10 | 0
[nimony\~nim-nation\~yurt](https://nimble.eu.org/pkg/nimony~nim-nation~yurt.md) | #nim3 | — | Nimony >= 0.6.5 | MIT | 2026-12-10 | 0
[nimony\~nim-nation\~vessel](https://nimble.eu.org/pkg/nimony~nim-nation~vessel.md) | #nim3 | — | Nimony >= 0.6.5 | MIT | 2026-12-10 | 5
[nimony\~nim-nation\~folio](https://nimble.eu.org/pkg/nimony~nim-nation~folio.md) | #nim3 | — | Nimony >= 0.6.5 | MIT | 2026-12-10 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nim-nation/tome/blob/HEAD/README.md)

```text
tome

TOML 1.0.0 for Nimony: a strict parser, a deterministic writer, a typed codec
and compile-time literals/files through a NIF plugin. Built on the
lattice value model.

import std/syncio
import tome

type
  Server = object
    host*: string = "127.0.0.1"
    port*: int = 8080

  Config = object
    server*: Server
    debug*: bool = false

let defaults = toml"""
[server]
host = "0.0.0.0"
port = 9000
"""

case decodeToml[Config](defaults)
of Ok(c):
  echo c.server.host, ":", c.server.port
of Err(e):
  echo $e

let text = encodeToml(Config(server: Server(host: "h", port: 1)))

Layers

Import | Adds

tome/parse | parseToml, parseTomlFile

tome/write | renderToml, encodeToml

tome/codec | decodeToml, decodeTomlFile, deriveToml

tome/literal | toml"...", tomlFile("...")

tome/options | TomlOptions and limits

tome/error | TomlError

import tome re-exports all of them.

Parsing

case parseToml(text)
of Ok(doc):
  echo doc{"server"}{"port"}.getInt
  echo doc{"owner"}{"dob"}.getDateTime
of Err(e):
  echo $e

The parser implements TOML 1.0.0: bare/quoted/dotted keys, tables, arrays of
tables, inline tables, arrays, all four temporal forms, integers with
0x/0o/0b and _, floats with inf/nan, and all string forms.

Semantic rules are enforced: duplicate keys, redefined tables, inline tables
that are extended, static arrays used as arrays of tables, and values that
conflict with a table are errors.

Typed decode

decodeToml[T] maps snake_case keys to camelCase fields by default,
keeps declared field defaults when a key is absent, and rejects unknown keys.
Pass CodecOptions to change either policy:

var opts = defaultTomlCodecOptions()
opts.naming = nsExact
opts.allowExtraKeys = true
opts.omitAbsent = false
let cfg = decodeToml[Config](text, opts)

deriveToml(T) runs the shared deriveCodec NIF plugin. It generates a
default-aware decode overload: fields with a declared default are optional,
fields without one are required. The wrappers are templates so they expand
where the fields are visible and the generated overload is selected.

Compile-time literals

toml"..." parses and validates during the build and expands to
ValueBuilder calls: the compiled program never re-parses the text.
tomlFile("relative/path.toml") does the same for a file and registers it
with dependsOn, so editing the file invalidates the plugin cache.

Limits are compile-time: 256 KiB and 128 nesting levels. Bigger inputs should
be parsed at runtime.

Errors and limits

TomlError carries kind, message, line, col, offset and path.
TomlOptions defaults:

Option | Default

maxBytes | 16 MiB

maxDepth | 128

maxStringLen | 8 MiB

maxArrayLen | 1_000_000

maxTableKeys | 100_000

keepLineInfo | true

Writer

renderToml writes data, not formatting: comments and the original header
order are not preserved. Objects become [table] headers; arrays of objects
become [[table]]; empty tables still get a header. Nulls and byte payloads
cannot be represented and are reported as teCodec.

Tests

cd tome
./ci/check.sh

tests/test_parse.nim covers the TOML matrix, tests/test_write.nim the
render/decode round-trip, tests/test_literal.nim the NIF plugin and
tests/test_conformance.nim the full official TOML 1.0.0 suite (717 fixtures,
including tagged-JSON value comparison). See
docs/conformance.md.

Guides and example

- 
Roadmap: planned work and deliberate non-goals.

- 
Design: parser, table semantics, writer and plugin.

- 
Guide: the recommended config pattern and pitfalls.

- 
Conformance: the full toml-test 1.0.0 gate and how to refresh it.

examples/load_config.nim loads examples/config.toml with deriveToml.
```
