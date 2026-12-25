# wasm-minimal-protocol

> macros and helpers to write Typst Plugin in Nim

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/wasm-minimal-protocol.html)

[Repository](https://github.com/nimpylib/wasm_minimal_protocol) · [Manifest](https://github.com/nimpylib/wasm_minimal_protocol/blob/HEAD/wasm_minimal_protocol.nimble) · [External documentation](https://wasm-minimal-protocol.nimpylib.org/)

## Installation

Nimble: `nimble install wasm-minimal-protocol` · Atlas: `atlas use wasm-minimal-protocol`

## Metadata

- License: MIT
- Owner: nimpylib
- Author: litlighilit
- Latest tag: v0.1.4
- Development manifest: 0.1.4
- Requires Nim: > 2.0.8
- Last commit date: 2026-09-28
- Stars: 2
- Documentation: external

Tags: [library](https://nimble.eu.org/categories/library.md), [utils](https://nimble.eu.org/categories/utils.md), [wasm](https://nimble.eu.org/categories/wasm.md), [webassembly](https://nimble.eu.org/categories/webassembly.md), [typst](https://nimble.eu.org/categories/typst.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim > 2.0.8](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/wasm-minimal-protocol.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol.json) · [versions](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/wasm-minimal-protocol/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=wasm-minimal-protocol,wasm_backend,metacall,cps_wasm)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[wasm-minimal-protocol](https://nimble.eu.org/pkg/wasm-minimal-protocol.md) | Selected | — | > 2.0.8 | MIT | 2026-09-28 | 0
[wasm\_backend](https://nimble.eu.org/pkg/wasm_backend.md) | #utils | — | >= 2.0.8 | MIT | 2026-09-05 | 0
[metacall](https://nimble.eu.org/pkg/metacall.md) | #wasm | v0.9.24 | >= 1.6.0 | Apache-2.0 | 2026-12-24 | 0
[cps\_wasm](https://nimble.eu.org/pkg/cps_wasm.md) | #wasm | — | >= 2.0.0 | MIT | 2026-09-09 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nimpylib/wasm_minimal_protocol/blob/HEAD/README.md)

```text
wasm-minimal-protocol for 

A no-longer-minimal protocol to write typst plugins, featured with:

- auto bi-convert between typst and Nim types like float, string and tables

- support default arguments and varargs

- ability to export existing function to typst, via export_typst_from

- reserving doc from Nim to typst, means no need to write document twice (turn off via compile flag -d:exportNimDocToTypst=off)

- alternative cbor engine to choose, via -d:cborious [^cborious]

- Fine-grained control over exported name, serialization & deserialization (ref datetime-parse example)

[^cborious]: requires manually installation like nimble install cborious

You want to write a plugin

For other languages like Rust, ref https://github.com/astrale-sharp/wasm-minimal-protocol, which is however really minimal (lacks features above).

Nim plugins can use this repo to automatically implement the protocol with a macro:

# Nim file
# /path/to/plugin.nim
import pkg/wasm_minmal_protocol

import std/[math, strutils]
from std/sugar import `->`

# used as `{.exportc.}`
func mew(n: int): string{.export_typst.} =
  "mew~".repeat n

export_typst_from_func spaces
export_typst_from_func fac, "factorial"
export_typst_from_func formatSize, ncTypst  # use typst name convention

# overloaded functions must be specified with a signature:
export_typst_from_func cbrt, (float) -> float
export_typst_from_func format, "str-format", (string, varargs[string]) -> string
export_typst_from_func strCount, "str-count", (string, string) -> string
# or `export_typst_from fac` to export as `fac`

compile using the binary this package provide, nim-typst-plugin (available if install via nimble install,
or after nimble build, it'll be in ./bin/ directory)

nim-typst-plugin -d:gen_typst /path/to/plugin.nim

Note this reply on your Nim installation and [wasi-stub][wasi-stub] (see below)

-d:gen_typst to also generate .typ file for handy use, other than bare .wasm

Then write:

// Typst file
#import "/path/to/plugin.typ": *
// no need to call cbor
#assert.eq(2.0, cbrt(8.0))
#str-format("$1 $2 was somehow translated literally", "violet", "evergarden")
#str-format("$# and $# refer to each", "spice", "wolf")
#assert.eq(str-count("litlighilit", "i"), 4)
#factorial(3)


You should also take a look at this repository's examples.
```
