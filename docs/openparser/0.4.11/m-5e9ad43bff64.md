# openparser/diff/types — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ByteView

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L16) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-0e73fa9045ca)

```nim
type ByteView = object
  data*: ptr UncheckedArray[byte]
  len*: int
```

```text
A read-only window of bytes that live somewhere else.

A `string` and a memory-mapped file are both just bytes, and the diff
core should not be able to tell them apart, or it stops being testable
with string literals. This is that boundary: a raw pointer plus a
length, mirroring the `data`/`len` pair `json.nim` keeps alongside its
owning `string`.

A view is a *borrowed* reference. Keeping the bytes alive is the
caller's responsibility; `source.nim` holds the constructors and the
file-backed owner that makes that easy. The zero value is a valid
empty view, which matters because an empty input is a normal case
rather than an error.
```

## type DiffAlgorithm

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L33) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-eb15caf02d6f)

```nim
type DiffAlgorithm = enum
```

```text
Which search produced the edit script. All three agree on cost and
differ only in output quality. See `DiffAlgorithm`'s use in `diff`.
```

## type DiffLineKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L40) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-02089c922f82)

```nim
type DiffLineKind = enum
```

## type DiffIntra

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L45) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-1a8f1da42857)

```nim
type DiffIntra = enum
```

## type DiffEol

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L50) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-a9c853e83bda)

```nim
type DiffEol = enum
```

## type DiffSpan

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-c3a156f850ca)

```nim
type DiffSpan = object
  start*: int
  stop*: int
```

```text
A half-open byte range `[start, stop)` inside a single line.

Populated only when `DiffOptions.intraLine` is true and only on
changed lines, so a UI can highlight the words that moved instead of
the whole line. The range refers to the owning side: side A for
`dlDelete`, side B for `dlInsert`.
```

## type DiffLine

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L65) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-7ee5cdef2c84)

```nim
type DiffLine = object
  kind*: DiffLineKind
  aLine*: int
  bLine*: int
  aByte*: int
  bByte*: int
  aLen*: int
  bLen*: int
  spans*: seq[DiffSpan]
  eol*: DiffEol
```

```text
One line of the diff, anchored on both sides where it exists.
```

## type DiffHunk

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L77) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-a6168f85d264)

```nim
type DiffHunk = object
  aStart*, aCount*: int
  bStart*, bCount*: int
  lines*: seq[DiffLine]
  heading*: string
```

```text
A contiguous run of lines plus surrounding context.
```

## type DiffSide

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L91) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-f5e89614629a)

```nim
type DiffSide = object
  name*: string
  view*: ByteView
  byteLen*: int
  lineCount*: int
  crlf*: bool
```

```text
Metadata for one input, plus the bytes themselves.

`name` is whatever the caller passed and is echoed by `renderUnified` in
the `---`/`+++` headers. `view` is the borrowed source the offsets in
every `DiffLine` refer to, kept here so a caller can render text long
after the diff without keeping the original string alive itself. It is
only valid while those bytes are: see `ByteView`.
```

## type DiffStats

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L105) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-8e7e2b0c0667)

```nim
type DiffStats = object
  added*: int
  removed*: int
  changed*: int
  bytesAdded*: int
  bytesRemoved*: int
  hunkCount*: int
```

```text
Precomputed totals so a caller never has to walk the hunks to draw a
summary bar.
```

## type Diff

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L115) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-9535f42f1fdd)

```nim
type Diff = object
  a*, b*: DiffSide
  hunks*: seq[DiffHunk]
  stats*: DiffStats
  algorithm*: DiffAlgorithm
  binary*: bool
  truncated*: bool
  comparedBinary*: bool
```

```text
The whole result. A `Diff` with no hunks means the inputs are
byte-identical, which is the cheap thing a caller checks first.
```

## type DiffOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L132) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-776f6c526429)

```nim
type DiffOptions = object
  context*: int
  algorithm*: DiffAlgorithm
  maxEditDistance*: int
  intraLine*: DiffIntra
  maxSpanBytes*: int
  ignoreBinary*: bool
```

## type DiffError

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L140) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-db981d384621)

```nim
type DiffError = object of ValueError
```

## const DiffContext

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L143) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-9f54c11395a1)

```nim
const DiffContext = 3
```

```text
git's default number of context lines
```

## const DiffMaxEditDistance

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L144) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-e128a376b56a)

```nim
const DiffMaxEditDistance = 1000
```

```text
ceiling on the Myers search cost, see `myers.nim`
```

## const DiffMaxSpanBytes

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L145) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-2e6c6bc8e94e)

```nim
const DiffMaxSpanBytes = 512
```

```text
longest line still diffed byte-by-byte
```

## const DiffBinarySniff

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L146) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-90e635aab29c)

```nim
const DiffBinarySniff = 8000
```

```text
bytes inspected for a NUL, matching git
```

## const DiffNoContext

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L148) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-6f9805059c7f)

```nim
const DiffNoContext = -1
```

```text
Pass as `DiffOptions.context` to ask for no context lines at all.

Needed because zero means "unset" for a numeric field in a plain object,
so `context: 0` cannot be told apart from omitting it. Matches git's
`-U0`, which is the one caller that genuinely wants changed lines alone.
```

## proc \[\]

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L155) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-5ba32f80b8af)

```nim
proc `[]`(v: ByteView, i: int): byte {.inline.}
```

```text
One byte. Bounds are checked, because a wrong index means a bug and
silence would only move the failure somewhere less obvious.
```

## proc at

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L160) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-718ade6d6809)

```nim
proc at(v: ByteView, i: int): ptr UncheckedArray[byte] {.inline.}
```

```text
Address of byte `i` as a typed pointer, for the bulk primitives that want
one rather than a per-byte accessor.

The one escape hatch in the module. Reached only from `kernel.nim` and only
after a length check, so no caller can read out of bounds through it. Nil
for an empty view, which callers never index.

Offsetting goes through `uint` rather than `p + i` because Nim defines
arithmetic on a scalar pointer but not on an `UncheckedArray` one.
```

## proc size

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L174) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-bfa1b8842003)

```nim
proc size(v: ByteView): int {.inline.}
```

## proc isEmpty

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L176) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-51be9a85669f)

```nim
proc isEmpty(v: ByteView): bool {.inline.}
```

## proc ==

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L178) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-030da6db0d74)

```nim
proc `==`(a, b: DiffSpan): bool
```

## proc spanLen

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L180) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-9edf9a674edf)

```nim
proc spanLen(s: DiffSpan): int {.inline.}
```

## proc contains

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L182) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-15a1d4a22227)

```nim
proc contains(s: DiffSpan, index: int): bool
```

```text
True when `index` falls inside the span, `[start, stop)`.
```

## proc slice

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L186) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-68a2192bf194)

```nim
proc slice(s: DiffSpan, content: string): string
```

```text
The span's slice of a line's content, for a caller that wants the changed
text rather than the range.
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L191) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-01c172b3d58a)

```nim
proc `$`(k: DiffLineKind): string
```

```text
Short name, for logs and error messages.
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L198) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-3becd6a27d15)

```nim
proc `$`(a: DiffAlgorithm): string
```

```text
Short name, matching the enum field.
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/types.nim#L205) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-5e9ad43bff64.html#s-6d0e34f0345f)

```nim
proc `$`(d: DiffStats): string
```

```text
Compact summary: `+12 -3 ~1, 2 hunks`.
```
