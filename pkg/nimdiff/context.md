# nimdiff

> Fast unified diffs in pure Nim. Myers O(ND) algorithm, git-xdiff grade performance.

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/nimdiff.html)

[Repository](https://github.com/capocasa/nimdiff) · [Manifest](https://github.com/capocasa/nimdiff/blob/HEAD/nimdiff.nimble)

## Installation

Nimble: `nimble install nimdiff` · Atlas: `atlas use nimdiff`

## Metadata

- License: MIT
- Owner: capocasa
- Author: carlo
- Development manifest: 0.1.0
- Requires Nim: >= 2.0.0
- Last commit date: 2026-11-19
- Stars: 0
- Documentation: unavailable

Tags: [diff](https://nimble.eu.org/categories/diff.md), [unified-diff](https://nimble.eu.org/categories/unified-diff.md), [myers](https://nimble.eu.org/categories/myers.md), [text-processing](https://nimble.eu.org/categories/text-processing.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/nimdiff/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/nimdiff.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimdiff.json) · [versions](https://nimble.eu.org/api/v1/packages/nimdiff/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimdiff/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimdiff/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimdiff/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimdiff/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimdiff,nimorphy,TextProcessing,nlp)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimdiff](https://nimble.eu.org/pkg/nimdiff.md) | Selected | — | >= 2.0.0 | MIT | 2026-11-19 | 1
[nimorphy](https://nimble.eu.org/pkg/nimorphy.md) | #text-processing | v0.1.3 | >= 2.0.0 | MIT | 2026-09-07 | 0
[TextProcessing](https://nimble.eu.org/pkg/TextProcessing.md) | #text-processing | — | >= 2.0 | MIT | 2027-01-01 | 0
[nlp](https://nimble.eu.org/pkg/nlp.md) | #text-processing | — | >= 2.0.0 | MIT | 2026-12-20 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/capocasa/nimdiff/blob/HEAD/README.md)

```text
nimdiff

Fast unified diffs in pure Nim — a rework of 3code's computeDiff built for
git-diff-class performance with a deliberately small implementation.

Why not the original

3code's computeDiff uses an O(nm) dynamic-programming LCS over seq[string]
lines. That is fine for editor-sized snippets, but it allocates a full nm int
matrix: two 10,000-line files cost ~400 MB and seconds of work. nimdiff uses
Myers' O(ND) algorithm in its linear-space divide-and-conquer form — the same
core as git's xdiff and GNU diff — plus line interning so the hot loop compares
32-bit ids instead of strings.

API

import nimdiff

computeDiff(before, after, label)   # 3code-compatible: "--- a/<label>" / "+++ b/<label>"
unifiedDiff(before, after, aLabel, bLabel, context = 3)  # label control
changes(before, after)              # structured script: seq[Change]
isBinary(s)                         # git's rule: NUL byte in the first 8 KiB

Change describes one contiguous edit region — before lines
[aStart, aStart+aLen) replaced by after lines [bStart, bStart+bLen) —
with an equal run of the same length on both sides between changes. EOLs are
part of a line's identity (so "foo" vs "foo\n" at EOF is a real change),
matching git's record model.

Output follows the standard unified format: hunk ranges per GNU/git rules
(,1 omitted, ,0 for pure insertions such as @@ -0,0 +1,2 @@), hunks
merged when separated by at most 2 * context lines, \ No newline at end of file markers, and the same binary-content suppression as 3code's
computeDiff.

CLI

nimdiff installs a binary comparable to diff -u:

usage: nimdiff [OPTION]... FILE1 FILE2|-
  -U N, --context=N   context lines (default 3)
  -u                  context of 3
  -h, --help

Exit status: 0 identical, 1 differ, 2 error (GNU convention).


Algorithm

- Line interning. Each input is scanned once; lines (EOL included) are
interned to dense uint32 ids through a small open-addressing table.
Probe hits are verified by 64-bit hash + length + memcmp, so ids are
exact, not probabilistic.

- Myers O(ND), linear space. Classic forward/backward middle-snake
divide and conquer on the id arrays (port of git xdiff/xdiffi.c).
Common prefix/suffix runs are trimmed at every recursion level.

- Effort heuristics. git's mxcost/heur_min triggers are kept verbatim:
past the cost threshold the recursion splits at the furthest-reaching
"interesting" snake. This bounds hostile inputs (files with no common
lines) at roughly git's runtime while leaving typical diffs minimal. The
split machinery keeps a needMin flag that reproduces the fully minimal
script if ever needed; the public API uses the fast path (git's default
too).

- Hunk rendering. Changes are grouped (gap <= 2*ctx), each group gets a
@@ header and its context window clamped to the file bounds.

One deliberate simplification versus git/GNU: no boundary compaction
(git's xdl_change_compact). On lines repeated around an edit, the chosen
boundary may differ from git's — both diffs are valid and minimal-cost, they
just pick different equal candidates. GNU diff, git, and nimdiff all disagree
with each other on such ties.

Performance

Wall-clock timings from bench/bench.sh (each cell best of 5 runs within
one harness pass, Nim 2.4.0, -d:release, Linux x86_64), corpora from
bench/gen.nim:

corpus | nimdiff | GNU diff | git diff --no-index

small (1k lines, 10 edits) | 1-2 ms | 1-2 ms | 2-4 ms

medium (100k lines, 1k edits) | 39-88 ms | 26-85 ms | 69-198 ms

large (1M lines, 2k edits) | 505-776 ms | 356-469 ms | 812-1053 ms

identical (500k lines) | 29-35 ms | 43-62 ms | 5-7 ms

worst (100k unrelated lines) | 748-851 ms | 2423-2977 ms | 425-555 ms

(Ranges over repeated full nimble bench runs; this box varies up to ~50%
on the hundred-ms rows.)

Same league as git and GNU diff on every corpus: clearly ahead of git on the
1M-line edit case, 3.5x ahead of GNU diff on the no-common-lines case. git's
identical-file number is a pure mmap + memcmp fast path; nimdiff pays two
36 MB reads instead.

Tests

nimble test runs:

- curated unit cases (headers, ranges, no-EOL markers, CRLF, binary, ctx=0),

- 4500 randomized fuzz cases checked for script validity, reconstruction
roundtrip, and minimality against a naive DP edit distance,

- a GNU diff differential: 10 curated unambiguous cases must match diff -u
byte-for-byte; 300 random cases must match GNU's exit code, and whenever
the two algorithms pick different boundaries, GNU patch must apply the
nimdiff output and reproduce the target exactly,

- 300 random patches verified by git apply,

- a 200k-line perf smoke (< 1s).

Layout

src/nimdiff.nim    library + CLI, one file, ~520 lines
tests/tall.nim     the whole suite
bench/gen.nim      corpus generator
bench/bench.sh     timing harness

```
