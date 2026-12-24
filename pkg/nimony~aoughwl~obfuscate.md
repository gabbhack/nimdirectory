# nimony\~aoughwl\~obfuscate

> Nim/Nimony obfuscators as adversarial test articles: obfuscate.nim renames every defined identifier to opaque tokens (source layer); obfnif.nim is a typed .s.nif to .s.nif compiler pass that renames …

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/nimony~aoughwl~obfuscate.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/aoughwl/obfuscate) · [Manifest](https://github.com/aoughwl/obfuscate/blob/HEAD/obfuscate.nimble)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/aoughwl/obfuscate"
```

## Metadata

- License: MIT
- Owner: aoughwl
- Author: savannt
- Development manifest: 0.2.0
- Last commit date: 2026-08-02
- Stars: 0
- Documentation: unavailable

Tags: [compiler-pass](https://nimble.eu.org/categories/compiler-pass.md), [name-mangling](https://nimble.eu.org/categories/name-mangling.md), [nif](https://nimble.eu.org/categories/nif.md), [nifler](https://nimble.eu.org/categories/nifler.md), [nim](https://nimble.eu.org/categories/nim.md), [nimony](https://nimble.eu.org/categories/nimony.md), [obfuscation](https://nimble.eu.org/categories/obfuscation.md), [obfuscator](https://nimble.eu.org/categories/obfuscator.md), [program-analysis](https://nimble.eu.org/categories/program-analysis.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

No literal requirements found.

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~obfuscate/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~aoughwl~obfuscate,nifkit,openparser,koutendb_nif)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~aoughwl\~obfuscate](https://nimble.eu.org/pkg/nimony~aoughwl~obfuscate.md) | Selected | — | Nimony | MIT | 2026-08-02 | 0
[nifkit](https://nimble.eu.org/pkg/nifkit.md) | #nif | v0.5.2 | >= 2.2.0 | MIT | 2026-12-15 | 2
[openparser](https://nimble.eu.org/pkg/openparser.md) | #nif | 0.4.0 | >= 2.2.10 | MIT | 2026-12-22 | 42
[koutendb\_nif](https://nimble.eu.org/pkg/koutendb_nif.md) | #nif | v0.1.1 | >= 2.2.0 | MIT | 2026-10-21 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/aoughwl/obfuscate/blob/HEAD/README.md)

```text
obfuscate

An obfuscator for Nimony, built as a test
article: a program-analysis that claims to understand code by its execution
structure rather than its identifier names (or its source shape)
should behave identically before and after obfuscation. This produces the
adversarial input for that test.

It works entirely on the compiler's own IR — parsed or typed NIF/AIF — and
never on source text. Because it rides on the token tree rather than characters,
it inherently cannot corrupt runtime data: strings, char literals and comments
are Str/Char tokens, not identifiers, so they are never rewritten. (The old
source-text name-mangler has been removed; this subsumes it.)

obfuscate — a NIF/AIF → NIF/AIF pass

obfuscate reads a .nif/.aif, rewrites it as a balanced token tree, and writes
it back in place — a standalone filter in the same family as nimony's own
nifler/hexer passes, i.e. literally a compiler-pipeline plugin. It auto-detects
which of the two layers a file is and adapts every rewrite to that dialect:

- 
Parsed (.p.nif / .nif, dialect nim-parsed) — the untyped tree
nifler/aowlparser emit from source. Identifiers are plain Ident tokens, so
renaming is by spelling: every name the modules declare
(proc/type/param/var/let/const/enum-field …) is mapped to an opaque token under
one shared map and every matching occurrence is rewritten. Foreign names
(stdlib, keywords, imports) are left alone. The result re-feeds nimsem and
behaves identically.

- 
Typed (.s.nif / .s.aif) — the sem-checked tree the interpreter runs.
Identifiers are Symbols carrying base.disamb.module, so renaming is
symbol-precise: a definition and every cross-module use collapse to one
canonical key and get the same opaque base, while re-homed generic
instantiations, lifetime hooks, operators and locals are provably untouched.

Obfuscation techniques

On top of renaming it weaves in behaviour-preserving control flow and destroys
provenance. Each technique is dialect-aware — the emitted node is valid in
whichever layer the file is:

flag | effect

(default) / --no-rename | rename declared identifiers/symbols to opaque tokens

--wrap-opaque | wrap a statement as if TRUE: S (typed) / if TRUE: S else: S (parsed)

--dead-else | give the opaque if a dead else that never runs (typed)

--dead-guard | precede a statement with a never-firing if FALSE: branch

--opaque-pred | make the injected TRUE/FALSE computed constants, e.g. and(true, not false), so a naive "is-it-literally-true?" scan is defeated

--junk-discard | inject side-effect-free discard <opaque-bool> no-op statements

--nest | wrap a statement in redundant stmts nesting

--strip-info | zero every token's line-info — annihilates source shape and provenance at the IR level

--wrap-rate:N | apply the per-statement injections on every Nth statement

--max-tokens:N | per-module output-token ceiling (default 700000). A module over it has its wrap-rate auto-doubled until it fits, so a large module never inflates past hexer's cursorToPosition assertion — which would abort hexer, make nifmake reuse the stale .c.nif, and ship a silently un-obfuscated (byte-identical) build

--name-style:opaque|confuse | o0,o1,… (default) or a visually-confusable l/I/1/i/j soup

--all | enable the full recommended set (rename + every technique)

--parsed / --typed | force the layer instead of auto-detecting it

Control flow is only ever injected around genuine executable statements —
never around declarations or directives — so moving a statement into an injected
scope can never hide an import, a let, or a type. Every injected branch
takes the same arm on every run and every discard is a no-op, so execution
structure — the set of decisions that actually vary — is preserved exactly.
A sound structure-based analysis behaves identically before and after; names and
shape give it zero help.

Usage

# build — obfuscate is a NIMONY program (not classic Nim); it links nimony's NIF libs
nimony c --path:$HOME/nimony/src/lib --path:$HOME/nimony/src/models \
         --path:$HOME/nimony/src/gear2 --path:$HOME/nimony/src/nimony obfuscate.nim

# parsed layer — obfuscate the untyped tree, then let nimsem re-check it
nifler p mod.nim mod.p.nif
obfuscate --all keep.txt mod.p.nif

# typed layer — obfuscate the sem-checked tree the interpreter/backends consume
obfuscate --wrap-opaque --dead-else --dead-guard --opaque-pred --strip-info keep.txt mod.s.nif

Files are rewritten in place and share one rename map, so a call in one module
still resolves to the renamed definition in another — pass every module of a
program together. The keep-list is one identifier per line (# starts a comment):
put keywords, stdlib names, imported symbols and the public API you ground against
there.

Verification

Behaviour preservation is checked end-to-end against nimony's own
aowli-interp: for both layers and every technique combination, the obfuscated
IR (re-nimsem'd in the parsed case) produces byte-for-byte identical program
output, including across a multi-module program whose exported symbols are
renamed under the shared map.

📖 Full docs → aoughwl.github.io/docs/obfuscate
```
