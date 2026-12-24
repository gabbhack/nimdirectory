# nimony\~nim-nation\~jot

> JSON extensions for Nimony on the std/json flat NIF buffer

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/nimony~nim-nation~jot.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/nim-nation/jot) · [Manifest](https://github.com/nim-nation/jot/blob/HEAD/jot.nimk)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/nim-nation/jot#v0.1.0"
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

[Direct dependents: 6](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot/dependents.json)

## API and examples

[README examples (8)](https://nimble.eu.org/examples/nimony~nim-nation~jot.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~nim-nation~jot/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~nim-nation~jot,nimony~nim-nation~lattice,flatty,serde)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~nim-nation\~jot](https://nimble.eu.org/pkg/nimony~nim-nation~jot.md) | Selected | — | Nimony >= 0.6.5 | MIT | 2026-12-10 | 6
[nimony\~nim-nation\~lattice](https://nimble.eu.org/pkg/nimony~nim-nation~lattice.md) | #nim3 | v0.1.0 | Nimony >= 0.6.5 | MIT | 2026-12-10 | 2
[flatty](https://nimble.eu.org/pkg/flatty.md) | flat | 0.4.0 | >= 2.0.0 | MIT | 2026-08-13 | 12
[serde](https://nimble.eu.org/pkg/serde.md) | json | v1.2.3 | — | MIT | 2026-04-20 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nim-nation/jot/blob/HEAD/README.md)

```text
jot

Small JSON extensions for Nimony, built on std/json's flat NIF buffer.

jot does not replace std/json. It keeps the same DOM (JsonTree over a
nifcore.TokenBuf, JsonNode as a cursor) and the same parser front end
(std/parsejson). It adds compile-time constructors and, as separate opt-in
modules, a depth-limited parser, a builder, a direct writer and typed codecs.

Start with the smallest import

import std/syncio
import jot

let doc = %*{
  "service": "billing",
  "retries": 3,
  "endpoints": ["/invoices", "/payments"],
}
echo $doc
# {"service":"billing","retries":3,"endpoints":["/invoices","/payments"]}

import jot gives you:

- %*{...} and %*[...]

- json"""..."""

- $ for a JsonNode

- JsonBuilder, because the constructors expand to builder calls

Everything else is opt-in:

Import | Adds | Use it for

jot/parse | parseJsonLimited, parseFileLimited | input from outside the program

jot/dom | {}, at, pretty, elem, == | ad-hoc reads and validation

jot/build | JsonBuilder | dynamic shapes and loops

jot/write | JsonWriter, writeJson | text output without a tree

jot/codec | deriveJson, parseJsonAs | stable mappings to Nim types

A module that only builds a payload never imports the parser, the writer or the
codecs.

When to use which layer

Situation | Use

Fixed shape, keys known at compile time | %*

Whole JSON text fixed at compile time | json"..."

Shape depends on loops or conditions | JsonBuilder

Only the text is needed (logs, responses) | JsonWriter / writeJson

Need to inspect or modify the document | parse/builder + jot/dom

Input crosses a trust boundary | parseJsonLimited

Stable mapping to a Nim object | deriveJson + parseJsonAs / fromJson

One-off decode, no type | jot/dom

Parse and decode errors handled separately | parseJsonLimited + fromJson

Constructors

%* builds objects and arrays from source values. Values may be runtime
expressions; keys must be string literals and duplicates are compile errors.

let id = 7
let doc = %*{"id": id, "tags": ["a", "b"], "flags": {"async": true}}

json"..." parses and validates a constant string during compilation, then
emits the same builder calls. Literals are capped at 256 KiB and 128 levels.

See Constructors.

Parse untrusted input

import std/[json, syncio]
import jot/parse

var tree = parseJsonLimited(body, maxDepth = 64)
if hasError(tree):
  echo errorMsg(tree)
else:
  echo len(tree.root)

Any syntax error, over-depth document or duplicate object member name becomes
one (null "message") tree, never a partial document. maxDepth defaults to
JotMaxDepth = 256; lower it for narrow formats. Duplicate keys are rejected by
default (rejectDuplicateKeys = true) because a document with them has no
single interoperable meaning. parseFileLimited also turns an unreadable file
into an error tree.

See Parsing.

Read with DOM helpers

import std/[json, syncio]
import jot/parse
import jot/dom

var tree = parseJsonLimited("""{"user":{"roles":["admin","dev"]}}""")
echo tree.root{"user"}{"roles"}.elem(1).getStr
echo at(tree.root, "/user/roles/0").getStr
echo pretty(tree.root)

Missing members and missing pointer paths give a real null node, not an
exception. See Reading.

Build dynamic documents

import std/[json, syncio]
import jot/build
import jot/dom

let b = initJsonBuilder()
objectStart(b)
field(b, "ok"): put(b, true)
field(b, "items"):
  arrayStart(b)
  for i in 0..<3:
    put(b, i)
  arrayEnd(b)
objectEnd(b)
echo $finish(b)

Containers must stay balanced; finish asserts otherwise. See
Building.

Write text directly

import std/syncio
import jot/write

var w = initJsonWriter()
objectStart(w)
key(w, "service")
put(w, "billing")
key(w, "attempts")
arrayStart(w)
put(w, 1)
put(w, 2)
arrayEnd(w)
objectEnd(w)
echo finish(w)     # {"service":"billing","attempts":[1,2]}

The writer owns commas, colons and escaping. writeJson(value) is the shortcut
for a whole value. See Writing.

Typed codecs

import std/[json, opt, syncio]
import jot/codec
import jot/parse

type
  Role = enum user, admin
  User = object
    id: int
    name: string
    email: Opt[string]
    role: Role = Role.user

deriveJson(User)

let u = User(id: 1, name: "Ada", email: some("ada@example.com"),
             role: Role.admin)
echo writeJson(u)

let back = parseJsonAs[User](writeJson(u))
echo back.id, " ", back.name

deriveJson generates specialised toJson, writeJson and fromJson
overloads. Optional arguments rename fields or exclude them:

deriveJson(Account, {"name": "full_name"}, ["email"])

The reader applies declared defaults and honours allowMissingKeys,
allowExtraKeys and typeFieldName. See
Codecs.

Limits and failure modes

Failure | Result

Invalid/empty/trailing JSON, nesting over maxDepth, or duplicate object keys | one (null "message") tree

Builder/writer nesting over maxDepth | assertion

Unbalanced builder/writer, wrong key/put order | assertion

Type mismatch or missing/extra key in fromJson | ValueError, reason in opts.readError

Unreadable file in parseFileLimited | error tree

parseJsonAs uses a copy of JsonOptions, so use parseJsonLimited +
fromJson when you need readError.

JsonBuilder and JsonWriter are single-threaded values. A JsonTree is
move-only; a JsonNode is copyable and keeps its buffer alive. See
Failure modes and
Limits.

Documentation

- Usage guide: every layer, when to use it, and how.

- Design: parser, plugin and codec internals.

- Examples: one runnable file per layer.

- Agent notes: invariants for contributors.

Build and test

The package needs a Nimony toolchain whose std/json exports nifcore and
makes readError public. Until that lands, point at a checkout carrying the
change:

./ci/check.sh

ci/check.sh runs the runtime tests, the expected-failure fixtures and the
examples. Benchmarks and individual examples:

NIMONY=nimony
$NIMONY c -d:release -r benchmarks/bench_json.nim
$NIMONY c -r examples/parse_and_read.nim
```
