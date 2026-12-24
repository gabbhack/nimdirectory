# vqsort

> A vectorized Quicksort (AVX2-only)

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/vqsort.html)

[Repository](https://github.com/Asc2011/vqsort) · [Manifest](https://github.com/Asc2011/vqsort/blob/HEAD/vqsort.nimble)

## Installation

Nimble: `nimble install vqsort` · Atlas: `atlas use vqsort`

## Metadata

- License: MIT
- Owner: Asc2011
- Author: A. Schoeller
- Development manifest: 0.1.0
- Requires Nim: >= 2.0.2
- Last commit date: 2024-03-12
- Stars: 6
- Documentation: unavailable

Tags: [data](https://nimble.eu.org/categories/data.md), [optimization](https://nimble.eu.org/categories/optimization.md), [sorting](https://nimble.eu.org/categories/sorting.md), [simd](https://nimble.eu.org/categories/simd.md), [quicksort](https://nimble.eu.org/categories/quicksort.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.2](https://nimble.eu.org/pkg/nim.md)
- [nimsimd >= 1.2.9](https://nimble.eu.org/pkg/nimsimd.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/vqsort/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/vqsort.json) · [versions](https://nimble.eu.org/api/v1/packages/vqsort/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/vqsort/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/vqsort/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/vqsort/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/vqsort/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=vqsort,quicksort,nimcso,csort)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[vqsort](https://nimble.eu.org/pkg/vqsort.md) | Selected | — | >= 2.0.2 | MIT | 2024-03-12 | 0
[quicksort](https://nimble.eu.org/pkg/quicksort.md) | #quicksort | — | >= 2.0.0 | MIT | 2026-08-05 | 0
[nimcso](https://nimble.eu.org/pkg/nimcso.md) | #data | v0.6.6 | >= 2.0.0 | MIT | 2026-02-21 | 0
[csort](https://nimble.eu.org/pkg/csort.md) | #sorting | 1.1.0 | >= 2.2.4 | Unlicense | 2026-10-31 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/Asc2011/vqsort/blob/HEAD/README.md)

```text
Vectorized Quicksort 'VQsort'

This is a pure Nim-version of VQsort (AVX2-version) based on the article 'Fast and Robust Vectorized In-Place Sorting of Primitive Types' from 2021 PDF by Blacher et al.
It combines sorting-networks (4/8/16) with bitonic merge procedures, a tiny pseudo-random generator (xoroshiro128+) on registers and a twofold pivot-selection strategy. The authors claim to dethrone Intels de-facto best performing sort algorithm. I can confirm its performance is amazing.
This implementation is for educational purposes. It can sort 32-bit Integers (and soon floats).
So this marks the return of Quicksort to the top of the food-chain of sorting algorithms.
Find the genuine C++ implementation of their project "Fast and Robust" at github-repo.

Note

According to this blog-post of June.2022 by Jan Wassenberg, it seems  Googles Brain-group has developed a advanced version of VQSort. It's based on their Highway-library and can support Intel-/ARM-/RISC-V-SIMD including all mainline compilers. If you are after a production-ready algorithm you can find it at github/google/highway/contrib/sort.
Their advanced version adapts to the SIMD-capabillities of the targeted platform - including AVX-512 - and does multithreading. Their paper says this gives another 1.5-2.8-X. Furthermore it can sort 8/16/32/64/128-Bit Integers and Floats. For a detailed description consult this preprint Vectorized and performance-portable Quicksort [ retrieved May.2022].
```
