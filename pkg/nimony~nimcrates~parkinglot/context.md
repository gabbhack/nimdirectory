# nimony\~nimcrates\~parkinglot

> Nimony port of Rust's parking\_lot crate: More compact and efficient implementations of the standard synchronization primitives

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/nimony~nimcrates~parkinglot.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/nimcrates/parkinglot) · [Manifest](https://github.com/nimcrates/parkinglot/blob/HEAD/parkinglot.nimble) · [Website](https://crates.io/crates/parking_lot)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/nimcrates/parkinglot"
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

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot/dependents.json)

## API and examples

[README examples (3)](https://nimble.eu.org/examples/nimony~nimcrates~parkinglot.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~nimcrates~parkinglot/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~nimcrates~parkinglot,nimony~nimcrates~msgpack,nimony~nimcrates~unicodewidth,nimony~nimcrates~url)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~nimcrates\~parkinglot](https://nimble.eu.org/pkg/nimony~nimcrates~parkinglot.md) | Selected | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0
[nimony\~nimcrates\~msgpack](https://nimble.eu.org/pkg/nimony~nimcrates~msgpack.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT | 2027-01-01 | 0
[nimony\~nimcrates\~unicodewidth](https://nimble.eu.org/pkg/nimony~nimcrates~unicodewidth.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0
[nimony\~nimcrates\~url](https://nimble.eu.org/pkg/nimony~nimcrates~url.md) | #nimcrates | — | Nimony >= 2.0.0 | MIT OR Apache-2.0 | 2027-01-01 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nimcrates/parkinglot/blob/HEAD/README.md)

````text
parkinglot — parking_lot for Nimony

A Nimony port of the Rust parking_lot crate. Built for Nimony 6.0.0
(commit a02d1c5c4, 2026-12-29). See status.md for what is ported and how it differs.

Installation

nimble install https://github.com/NimCrates/parkinglot
# or, inside an Atlas workspace
atlas use https://github.com/NimCrates/parkinglot

Then add the package to Nimony's search path: nimony c -p:"$(nimble path parkinglot)" app.nim
(repeat -p: for each dependency).

Dependencies

None.

Development

nimble typecheck   # nimony check
nimble test        # test suite
nimble doctest     # run the examples below
nimble docs        # HTML docs in docs/

A port of the Rust parking_lot crate's API shape: data-carrying
synchronization primitives where the protected value lives inside the
lock, like Rust's Mutex<T>. Three primitives are provided — Mutex[T]
(lock/unlock/tryLock, the withLock scoped template, data field),
Condvar (paired with a Mutex[T]), and RwLock[T] (read/write locking
with withReadLock/withWriteLock and a readerCount state accessor).
The examples below are single-threaded — they exercise the API and the lock
state transitions; multi-threaded choreography is what the crate is for,
but demonstrating it needs a second thread.

Import

Each example imports what it needs — typically import std/[syncio, assertions]
for echo/assert plus import parkinglot. Every ```nim block in this file
is a complete, runnable program; nimble doctest compiles and runs
them all.

API

Symbol | Kind | Description

Mutex[T] | object | Mutual-exclusion lock owning its data: T

initMutex[T](value: sink T): Mutex[T] | proc | New mutex holding value

lock(m) / unlock(m) | proc | Acquire / release

tryLock(m): bool | proc | Acquire without blocking; false if held

withLock(m): | template | Scoped access: lock, run body, always unlock

m.data | field | The protected value — touch it inside withLock

Condvar | object | Condition variable paired with a Mutex[T]

initCondvar(): Condvar | proc | New, uninitialized-until-notify condvar

wait(c, m) | proc | Unlock m, block until notified, re-lock m

notifyOne(c) / notifyAll(c) | proc | Wake one / every waiter

RwLock[T] | object | Reader-writer lock owning its data: T

initRwLock[T](value: sink T): RwLock[T] | proc | New rwlock holding value

readLock / readUnlock / writeLock / writeUnlock | proc | Manual lock pairs

tryReadLock / tryWriteLock | proc | Non-blocking attempts

readerCount(rw): int64 | proc | State: 0 free, > 0 readers, -1 writer

withReadLock(rw): / withWriteLock(rw): | template | Scoped access pairs

Example 1 — Mutex: the data lives inside the lock

import std/[syncio, assertions]
import parkinglot

# Like Rust's Mutex<T>, the value is part of the lock object:
var m = initMutex(42)

# withLock is the everyday form: acquire, run the body, always release:
m.withLock:
  m.data += 1
assert m.data == 43 # single-threaded here, so a bare read is safe to demo

# Or drive the lock by hand:
lock(m)
m.data *= 2
unlock(m)
assert m.data == 86

# tryLock takes a free lock without blocking:
assert m.tryLock()
m.data -= 6
unlock(m)
assert m.data == 80

# Structured payloads work the same way:
type Counter = object
  hits: int
  name: string
var cm = initMutex(Counter(hits: 0, name: "hits"))
cm.withLock:
  cm.data.hits += 1
  cm.data.hits += 1
assert cm.data.hits == 2
assert cm.data.name == "hits"
echo "mutex example OK"

Example 2 — Condvar: notify with no waiters

import std/[syncio, assertions]
import parkinglot

var m = initMutex(0)
var cv = initCondvar()

# Notifying with no waiters present is a no-op - it must not crash:
cv.notifyOne()
cv.notifyAll()

# The classic pattern: change shared state under the lock, then notify:
m.withLock:
  m.data = 1
cv.notifyOne()
assert m.data == 1

# wait(c, m) atomically unlocks m, blocks until a notification arrives and
# re-locks m on return. Calling it here would deadlock (no other thread to
# wake us), so multi-threaded wait/notify choreography lives in README.md
# rather than in these single-threaded examples.
echo "condvar example OK"

Example 3 — RwLock state transitions

import std/[syncio, assertions]
import parkinglot

var rw = initRwLock("value")

# Scoped read access; fully released afterwards:
rw.withReadLock:
  assert rw.data == "value"
assert rw.readerCount == 0'i64 # 0 = free

# Readers nest: several read locks can be held at once:
rw.readLock()
rw.readLock()
assert rw.readerCount == 2'i64
rw.readUnlock()
rw.readUnlock()
assert rw.readerCount == 0'i64

# While a reader holds the lock, a writer cannot take it...
assert rw.tryReadLock()
assert not rw.tryWriteLock()
rw.readUnlock()

# ...and a writer excludes readers and other writers alike:
rw.writeLock()
assert rw.readerCount == -1'i64 # -1 = writer holds the lock
assert not rw.tryReadLock()
assert not rw.tryWriteLock()
rw.writeUnlock()
assert rw.readerCount == 0'i64

# Scoped write access mutates; scoped read access observes:
rw.withWriteLock:
  rw.data = "mutated"
rw.withReadLock:
  assert rw.data == "mutated"

# tryWriteLock on a free lock:
assert rw.tryWriteLock()
rw.data = "exclusive"
rw.writeUnlock()
echo "rwlock example OK"

Notes

- Mutex/Condvar wrap Nimony's std/locks (pthread-backed) rather than
parking_lot's own futex core, and RwLock is a spin implementation over
std/atomics; the API shape is what carries over, not the performance
claims. Copies of locks are compile-time errors (.error on =copy),
as in Rust; passing ownership works through sink.

- No RAII guard objects (the Nimony idiom is withLock), no timeouts, no
FairMutex, no Arc-aware APIs.

- See status.md for the full deviation list.

Credits and license

Ported from parking_lot; credit for the design belongs to its authors. The Nim port is by Ghazali.
License: MIT OR Apache-2.0. See LICENSE.
````
