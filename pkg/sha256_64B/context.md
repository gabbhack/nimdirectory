# sha256\_64B

> sha256 hash of batches of 64B blocks in parallel via pure asm lib hashtree

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/sha256_64B.html)

**Archived repository.**

[Repository](https://github.com/status-im/sha256_64B) · [Manifest](https://github.com/status-im/sha256_64B/blob/HEAD/sha256_64B.nimble)

## Installation

Nimble: `nimble install sha256_64B` · Atlas: `atlas use sha256_64B`

## Metadata

- License: MIT or Apache License 2.0
- Owner: status-im
- Author: Status Research & Development GmbH
- Development manifest: 0.0.1
- Requires Nim: >= 1.0
- Last commit date: 2023-05-16
- Stars: 3
- Documentation: unavailable

Tags: [sha256\_64b](https://nimble.eu.org/categories/sha256_64b.md), [sha256](https://nimble.eu.org/categories/sha256.md), [batch parallel hash](https://nimble.eu.org/categories/x~db626f88bfb5c9f03254.md), [assembly optimization](https://nimble.eu.org/categories/x~393b412764803b5f99f2.md), [merkle tree](https://nimble.eu.org/categories/x~305d7abb3a8e806f3806.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/sha256_64B/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/sha256_64B.json) · [versions](https://nimble.eu.org/api/v1/packages/sha256_64B/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/sha256_64B/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/sha256_64B/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/sha256_64B/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/sha256_64B/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=sha256_64B,hashtree_abi,constantine,crunchy)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[sha256\_64B](https://nimble.eu.org/pkg/sha256_64B.md) | Selected | — | >= 1.0 | MIT or Apache License 2.0 | 2023-05-16 | 0
[hashtree\_abi](https://nimble.eu.org/pkg/hashtree_abi.md) | #sha256 | v0.2.6 | >= 1.6.0 | MIT | 2026-12-03 | 1
[constantine](https://nimble.eu.org/pkg/constantine.md) | #sha256 | v0.2.0 | >= 2.2.0 | MIT or Apache License 2.0 | 2026-12-07 | 0
[crunchy](https://nimble.eu.org/pkg/crunchy.md) | #sha256 | 0.1.11 | >= 1.4.8 | MIT | 2026-11-15 | 10

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/status-im/sha256_64B/blob/HEAD/README.md)

```text
This is a Nim wrapper for https://github.com/prysmaticlabs/hashtree which is
about SHA256 hashing batches of 64B blocks in parallel which can be useful to
hash a Merkle Tree.

Building & Testing

It should just work to:

nimble install sha256_64B


You could then do an out-of-tree test by

    cp -pr tests /tmp
    cd /tmp/tests
    nim r --cc:gcc tests/autoselect.nim
dig: [[245, 165, 253, 66, 209, 106, 32, 48, 39, 152, 239, 110, 211, 9, 151, 155, 67, 0, 61, 35, 32, 217, 240, 232, 234, 152, 49, 169, 39, 89, 251, 75]]


(If you have cligen installed then you can also compile tests/bench. On Windows,
you may need a large -b= to get a long enough test for meaningful times.)

Supported platforms

The optimization so far is only done on amd64/x86_64 and some ARM. Object files
for libhashtree.a are only provided for Linux, Windows, & OSX.  (This should be
made more specific in a few ways.)

License

Licensed and distributed under either of

- MIT license: LICENSE-MIT or http://opensource.org/licenses/MIT

or

- Apache License, Version 2.0, (LICENSE-APACHEv2 or http://www.apache.org/licenses/LICENSE-2.0)

at your option. These files may not be copied, modified, or distributed except according to those terms.
```
