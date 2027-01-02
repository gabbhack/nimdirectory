# nimony\~nimcrates\~crossbeamutils

> Nimony port of Rust's crossbeam-utils crate: Utilities for concurrent programming

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/nimony~nimcrates~crossbeamutils.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/nimcrates/crossbeamutils) · [Manifest](https://github.com/nimcrates/crossbeamutils/blob/HEAD/crossbeamutils.nimble) · [Website](https://crates.io/crates/crossbeam-utils)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/nimcrates/crossbeamutils"
```

## Metadata

- License: MIT OR Apache-2.0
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

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils/dependents.json)

## API and examples

[README examples (4)](https://nimble.eu.org/examples/nimony~nimcrates~crossbeamutils.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~crossbeamutils/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~nimcrates~crossbeamutils,nimony~nimcrates~adler32,nimony~nimcrates~glob,nimony~nimcrates~httparse)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~nimcrates\~crossbeamutils](https://nimble.eu.org/pkg/nimony~nimcrates~crossbeamutils.md) | Selected | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0
[nimony\~nimcrates\~adler32](https://nimble.eu.org/pkg/nimony~nimcrates~adler32.md) | #nimcrates | — | Nimony >= 2.0.0 | 0BSD OR MIT OR Apache-2.0 | 2027-01-01 | 1
[nimony\~nimcrates\~glob](https://nimble.eu.org/pkg/nimony~nimcrates~glob.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 1
[nimony\~nimcrates\~httparse](https://nimble.eu.org/pkg/nimony~nimcrates~httparse.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nimcrates/crossbeamutils/blob/HEAD/README.md)

````text
crossbeamutils — Atomics, Backoff and Cache Padding for Nimony

A Nimony port of the Rust crossbeam-utils crate. Built for Nimony 6.0.0
(commit a02d1c5c4, 2026-12-29). See status.md for what is ported and how it differs.

Installation

nimble install https://github.com/NimCrates/crossbeamutils
# or, inside an Atlas workspace
atlas use https://github.com/NimCrates/crossbeamutils

Then add the package to Nimony's search path: nimony c -p:"$(nimble path crossbeamutils)" app.nim
(repeat -p: for each dependency).

Dependencies

None.

Development

nimble typecheck   # nimony check
nimble test        # test suite
nimble doctest     # run the examples below
nimble docs        # HTML docs in docs/

A port of the Rust crossbeam-utils crate's three core utilities:
AtomicCell[T] (a thread-safe mutable memory location built on
Nimony's std/atomics), Backoff (exponential backoff for spin
loops) and CachePadded[T] (false-sharing prevention). These examples
are single-threaded and deterministic; the same operations are safe to
share across threads (loads Acquire, stores Release,
read-modify-write AcqRel — see status.md).

Import

Each example imports what it needs — typically import std/[syncio, assertions]
for echo/assert plus import crossbeamutils. Every ```nim block in this file is a
complete, runnable program; nimble doctest compiles and runs them all.

API

Symbol | Kind | Description

AtomicCell[T: Trivial] | object | The atomic counterpart of Cell

initAtomicCell[T](v: T): AtomicCell[T] | proc | New cell initialized with v (AtomicCell::new)

load(c: var AtomicCell[T]): T | proc | Read (Acquire)

store(c: var AtomicCell[T]; v: T) | proc | Write (Release)

swap(c: var AtomicCell[T]; v: T): T | proc | Store v, return the previous value (AcqRel)

compareExchange(c; current: var T; newVal: T): bool | proc | CAS: on failure refreshes current with the observed value

compareExchangeWeak(c; current: var T; newVal: T): bool | proc | Weak CAS for retry loops

fetchAdd/fetchSub/fetchAnd/fetchOr/fetchXor/fetchNand/fetchMax/fetchMin(c; v): T | procs | Read-modify-write; return the PREVIOUS value

fetchUpdate(c; f: proc (cur: T): T): T | proc | Apply f, retrying while other threads interfere

take(c; zero: T): T | proc | Read the value and store zero in its place

intoInner(c: AtomicCell[T]): T | proc | Consume the cell, return the contained value

isLockFree[T](): bool | proc | True for machine-word-sized Trivial types (always, here)

Backoff | object | Exponential backoff for spin loops (per-thread object)

initBackoff(): Backoff / reset(b: var Backoff) | proc | Start over / restart from the first step

spin(b: var Backoff) | proc | 2^min(step,6) pause instructions, then step++

snooze(b: var Backoff) | proc | Pauses while steps are small, then OS thread yields

isCompleted(b: Backoff): bool / step(b: Backoff): int | procs | Plateaued? / current step number

yieldNow() | proc | One OS thread yield (sched_yield)

CachePadded[T] | object | Value padded so adjacent CachePaddeds don't share a line

initCachePadded[T](v: T): CachePadded[T] / intoInner | proc | Wrap / unwrap

CacheLineBytes, SpinLimit, YieldLimit | consts | 64 / 6 / 10

Example 1 — AtomicCell basics: load, store, swap, CAS

import std/[syncio, assertions]
import crossbeamutils

var a = initAtomicCell(7'i64)
assert a.load() == 7
a.store(8)
assert a.load() == 8
assert a.swap(9) == 8 # swap stores 9 and returns the PREVIOUS value
assert a.load() == 9

# compareExchange takes `current` as a var: on failure the observed value
# is written back into it (Nim's std/atomics convention):
var cur = 9'i64
assert a.compareExchange(cur, 10)
assert a.load() == 10
var cur2 = 5'i64
assert not a.compareExchange(cur2, 11) # 10 != 5: fails
assert cur2 == 10 # ...and `cur2` was refreshed with the observed value
assert a.load() == 10

# intoInner consumes the cell; isLockFree is true for word-sized types:
assert a.intoInner() == 10
assert isLockFree[int64]()
assert isLockFree[bool]()

# fetchAdd/fetchSub return the previous value (this is the counter idiom
# used by multiple threads; single-threaded here for determinism):
var counter = initAtomicCell(0'i32)
assert counter.fetchAdd(5) == 0
assert counter.load() == 5
assert counter.fetchSub(2) == 5
assert counter.load() == 3
echo "AtomicCell basics OK"

Example 2 — the fetch family, enums, bools, take

import std/[syncio, assertions]
import crossbeamutils

# Bit-twiddling fetch ops — every one returns the PREVIOUS value:
var a = initAtomicCell(12'i64)
assert a.fetchAnd(0x0F) == 12
assert a.load() == 12
assert a.fetchOr(0x30) == 12
assert a.load() == 0x3C
assert a.fetchXor(0x0F) == 0x3C
assert a.load() == 0x33
assert a.fetchNand(0x0F) == 0x33
assert a.load() == 0x30 # 0x33 and not 0x0F

# fetchMax/fetchMin store only when larger/smaller, but always return old:
assert a.fetchMax(0x10) == 0x30 # 0x10 < 0x30 -> no store
assert a.load() == 0x30
assert a.fetchMax(0xFF) == 0x30
assert a.load() == 0xFF
assert a.fetchMin(0x30) == 0xFF
assert a.load() == 0x30

# fetchUpdate applies a function under CAS-retry semantics:
proc double(x: int64): int64 = x * 2
var u = initAtomicCell(3'i64)
assert u.fetchUpdate(double) == 3 # returns the value it replaced
assert u.load() == 6

# Wrapping arithmetic on small ints:
var u8c = initAtomicCell(250'u8)
assert u8c.fetchAdd(10) == 250
assert u8c.load() == 4 # 250 + 10 mod 256

# take: read-and-clear (the neutral value is passed explicitly):
var t = initAtomicCell(5'i64)
assert t.take(0'i64) == 5
assert t.load() == 0

# Enums are Trivial, so they work as cell values:
type Color = enum cRed cGreen cBlue
var e = initAtomicCell(cGreen)
assert e.load() == cGreen
e.store(cBlue)
assert e.load() == cBlue
var ecur = cBlue
assert e.compareExchange(ecur, cRed)
assert e.load() == cRed

# AtomicCell[bool] has its own logical fetch ops:
var bl = initAtomicCell(true)
assert bl.fetchOr(false) == true
assert bl.fetchAnd(false) == true # returns the old value...
assert bl.load() == false          # ...and stores false
echo "fetch family OK"

Example 3 — Backoff: the step state machine

import std/[syncio, assertions]
import crossbeamutils

# A Backoff belongs to one thread: each step pauses about twice as long
# as the previous one, capped at 2^SpinLimit (64) pauses per spin().
var b = initBackoff()
assert b.step() == 0
assert not b.isCompleted()
b.spin()
assert b.step() == 1
b.spin()
b.spin()
assert b.step() == 3

# spin() saturates at SpinLimit + 1 (7) — pause-only progression is
# never "completed":
var n = 0
while n < 100:
  b.spin()
  inc n
assert b.step() == SpinLimit + 1
assert not b.isCompleted()
b.reset()
assert b.step() == 0

# snooze(): pauses while the steps are small, then OS thread yields
# once past SpinLimit; the step saturates at YieldLimit + 1 (11):
b.snooze()
assert b.step() == 1
n = 0
while n < 6:
  b.snooze()
  inc n
assert b.step() == 7 # now beyond SpinLimit: further snoozes yield
n = 0
while n < 4:
  b.snooze()
  inc n
assert b.step() == YieldLimit + 1
assert b.isCompleted() # time to block on a real primitive, not spin

# A completed backoff stays pinned:
n = 0
while n < 50:
  b.snooze()
  inc n
assert b.step() == YieldLimit + 1

# yieldNow is the plain one-line OS yield; reset restarts the ladder:
yieldNow()
b.reset()
assert not b.isCompleted()
echo "Backoff OK"

Example 4 — CachePadded: size rounding and separation

import std/[syncio, assertions]
import crossbeamutils

# sizeof(CachePadded[T]) is always a multiple of the cache line (64):
assert sizeof(CachePadded[int8]) mod 64 == 0
assert sizeof(CachePadded[int64]) mod 64 == 0
assert sizeof(CachePadded[bool]) mod 64 == 0

# ...rounding up to 64 for anything up to one line, two lines beyond:
assert sizeof(CachePadded[int8]) == 64
type Big100 = object
  payload: array[100, byte]
assert sizeof(CachePadded[Big100]) == 128

# The value is stored directly in the wrapper:
var p = initCachePadded(7'i64)
assert p.value == 7
assert p.intoInner() == 7

# The intended use: wrap atomics that different threads hammer, so that
# adjacent fields sit on different cache lines (false sharing removed):
var qhead = initCachePadded(initAtomicCell(0'i64))
var qtail = initCachePadded(initAtomicCell(0'i64))
discard qhead.value.fetchAdd(1)
assert qhead.value.load() == 1
assert qtail.value.load() == 0
assert sizeof(qhead) == 64

# Two adjacent CachePadded values in an array are a full line apart:
var arr = [initCachePadded(1'i64), initCachePadded(2'i64)]
let addr0 = cast[int](addr arr[0])
let addr1 = cast[int](addr arr[1])
assert addr1 - addr0 == 64
echo "CachePadded OK"

Notes

- Module-level cells shared with threads need {.feature: "assumeSync".} at
the USER's module (the library cannot carry it); the two-thread race test
in tests/test_crossbeamutils.nim shows the pattern.

- AtomicCell is constrained to Trivial types (integers, bool, enums,
pointers) — Nimony's std/atomics has no wider transmute path; the Rust
crate's SeqLock fallback for big types is not ported.

- compareExchange's current is a var out-param: Rust's Result return
became Nim's std/atomics calling convention.

- CachePadded rounds to 64 (the crate uses 128 on x86-64 to also defeat
the spatial prefetcher); the object's alignment stays that of T, but
adjacent padded values still land on different lines.

- See status.md for the full deviation list.

Credits and license

Ported from crossbeam-utils; credit for the design belongs to its authors. The Nim port is by Ghazali.
License: MIT OR Apache-2.0. See LICENSE.
````
