# nimony\~nimcrates\~unicodenormalization

> Nimony port of Rust's unicode-normalization crate: Unicode normalization forms NFC, NFD, NFKC and NFKD

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/nimony~nimcrates~unicodenormalization.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/nimcrates/unicodenormalization) · [Manifest](https://github.com/nimcrates/unicodenormalization/blob/HEAD/unicodenormalization.nimble) · [Website](https://crates.io/crates/unicode-normalization)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/nimcrates/unicodenormalization"
```

## Metadata

- License: (MIT OR Apache-2.0) AND Unicode-3.0
- Owner: nimcrates
- Author: Ghazali
- Latest tag: v0.1.0
- Development manifest: 0.1.0
- Requires Nim: >= 2.0.0
- Last commit date: 2027-01-01
- Stars: 0
- Documentation: unavailable

Tags: [nim](https://nimble.eu.org/categories/nim.md), [nimcrates](https://nimble.eu.org/categories/nimcrates.md), [nimony](https://nimble.eu.org/categories/nimony.md), [rust-port](https://nimble.eu.org/categories/rust-port.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization/dependents.json)

## API and examples

[README examples (3)](https://nimble.eu.org/examples/nimony~nimcrates~unicodenormalization.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~unicodenormalization/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~nimcrates~unicodenormalization,nimony~nimcrates~unicodebidi,nimony~nimcrates~unicodesegmentation,nimony~nimcrates~unicodewidth)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~nimcrates\~unicodenormalization](https://nimble.eu.org/pkg/nimony~nimcrates~unicodenormalization.md) | Selected | — | Nimony >= 2.0.0 | (MIT OR Apache-2.0) AND Unicode-3.0 | 2027-01-01 | 0
[nimony\~nimcrates\~unicodebidi](https://nimble.eu.org/pkg/nimony~nimcrates~unicodebidi.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0
[nimony\~nimcrates\~unicodesegmentation](https://nimble.eu.org/pkg/nimony~nimcrates~unicodesegmentation.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0
[nimony\~nimcrates\~unicodewidth](https://nimble.eu.org/pkg/nimony~nimcrates~unicodewidth.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nimcrates/unicodenormalization/blob/HEAD/README.md)

````text
unicodenormalization — Unicode NFC/NFD/NFKC/NFKD for Nimony

A Nimony port of the Rust unicode-normalization crate. Built for Nimony 6.0.0
(commit a02d1c5c4, 2026-12-29). See status.md for what is ported and how it differs.

Installation

nimble install https://github.com/NimCrates/unicodenormalization
# or, inside an Atlas workspace
atlas use https://github.com/NimCrates/unicodenormalization

Then add the package to Nimony's search path: nimony c -p:"$(nimble path unicodenormalization)" app.nim
(repeat -p: for each dependency).

Dependencies

None.

Development

nimble typecheck   # nimony check
nimble test        # test suite
nimble doctest     # run the examples below
nimble docs        # HTML docs in docs/

A port of the Rust unicode-normalization crate's core: the four
normalization forms of UAX #15,
built from the crate's Unicode 18.0.0 tables (decompositions, canonical
combining classes, composition pairs — flattened from the crate's
minimal-perfect-hash tables into plain binary-searched arrays) plus the
crate's normalization quick checks.

Import

Each example imports what it needs — typically import std/[syncio, assertions]
plus import unicodenormalization. Every ```nim block in this file is a
complete, runnable program; nimble doctest compiles and runs them all.

API

Symbol | Kind | Description

nfd(s: string): string | proc | Normalization Form D (canonical decomposition + canonical ordering)

nfc(s: string): string | proc | Normalization Form C (NFD + canonical composition)

nfkd(s: string): string | proc | Normalization Form KD (compatibility decomposition)

nfkc(s: string): string | proc | Normalization Form KC (NFKD + composition)

canonicalDecomposition(c: int) | func | full canonical decomposition as a UTF-8 string ("" = none)

compatibilityDecomposition(c: int) | func | full compatibility decomposition ("" = none)

canonicalCombiningClassCp(c: int): int | func | the ccc of a code point (0 = starter)

compositionPairCp(c1, c2: int) | func | canonical composition pair lookup (Hangul is algorithmic)

canonicalDecompCp / compatDecompCp | func | the raw table lookups behind the above

QuickCheckValue | enum | qcYes / qcNo / qcMaybe (the crate's IsNormalized)

isNfcQuickCheck(s): QuickCheckValue | proc | tri-state NFC quick check (likewise isNfd/Nfkc/NfkdQuickCheck)

qcNfcCp(c): QuickCheckValue | func | per-code-point quick check (likewise qcNfd/Nfkc/NfkdCp)

isNfc(s): bool | proc | authoritative: quick check with Maybe resolved by nfc(s) == s (likewise isNfd/isNfkc/isNfkd)

Example 1 — the four forms

import std/[syncio, assertions]
import unicodenormalization

# ANGSTROM SIGN: singleton canonical decomposition; NFC composes it to
# the precomposed LATIN CAPITAL A WITH RING:
assert nfd("\u212B") == "A\u030A"
assert nfc("\u212B") == "\u00C5"
assert nfkd("\u212B") == "A\u030A"
assert nfkc("\u212B") == "\u00C5"

# OHM SIGN folds to GREEK CAPITAL OMEGA; the ﬁ ligature only splits under
# compatibility decomposition:
assert nfkc("\u2126") == "\u03A9"
assert nfc("\uFB01") == "\uFB01"
assert nfkd("\uFB01") == "fi"
assert nfkc("\uFB01") == "fi"
echo "forms example OK"

Example 2 — canonical ordering and blocked composition

import std/[syncio, assertions]
import unicodenormalization

# NFD orders combining marks by canonical combining class (220 below
# sorts before 230 above), and NFC does not compose across a blocked mark:
assert nfd("q\u0307\u0323") == "q\u0323\u0307"
assert nfd("A\u0344") == "A\u0308\u0301"
assert nfc("A\u0308") == "\u00C4"
assert nfc("A\u0308\u0301") == "\u00C4\u0301"

# Hangul composes/decomposes algorithmically (L+V, LV+T):
assert nfd("\uAC01") == "\u1100\u1161\u11A8"
assert nfc("\u1100\u1161\u11A8") == "\uAC01"
echo "ordering example OK"

Example 3 — decomposition accessors and quick checks

import std/[syncio, assertions]
import unicodenormalization

let d = canonicalDecomposition(0xC5)     # LATIN CAPITAL LETTER A WITH RING
assert d.found and d.s == "A\u030A"
assert not canonicalDecomposition(0x41).found
let k = compatibilityDecomposition(0xFB04)  # LATIN SMALL LIGATURE FFL
assert k.found and k.s == "ffl"
assert canonicalCombiningClassCp(0x0300) == 230
assert canonicalCombiningClassCp(0x41) == 0

# quick checks: a precomposed char that recomposes is NFC-quick-Yes
# while NFD decomposes it; "A" + ring is a Maybe that resolves to No:
assert isNfcQuickCheck("\u00C5") == qcYes
assert isNfdQuickCheck("\u00C5") == qcNo
assert isNfcQuickCheck("A\u030A") == qcMaybe
assert not isNfc("A\u030A") and nfc("A\u030A") == "\u00C5"
assert isNfkcQuickCheck("\uFB01") == qcNo
assert qcNfcCp(0x2126) == qcNo          # OHM SIGN never recomposes
echo "accessor example OK"

Notes

- Stream-Safe formatting, CJK compatibility-variant rewriting and
is_combining_mark are not ported, so their supporting tables are not
ported either.

- One-shot string functions instead of the crate's lazy iterators; the
crate's minimal-perfect-hash table machinery became plain arrays +
binary search (same values; the crate's 33 astral composition pairs
are a second small table behind the same compositionPairCp).

- The port passes the full official NormalizationTest.txt conformance
suite (20171 lines) — see status.md for the deviation
list and the test coverage.

Credits and license

Ported from unicode-normalization; credit for the design belongs to its authors. The Nim port is by Ghazali.
License: (MIT OR Apache-2.0) AND Unicode-3.0. See LICENSE.
````
