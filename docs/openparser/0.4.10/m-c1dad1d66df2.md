# openparser/regex/prefilter — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/regex/prefilter.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PrefilterKind

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/regex/prefilter.nim#L13) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-c1dad1d66df2.html#s-ba8bf0148c96)

```nim
type PrefilterKind = enum
```

## type Prefilter

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/regex/prefilter.nim#L27) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-c1dad1d66df2.html#s-a4260f9784c7)

```nim
type Prefilter {.acyclic.} = ref object
  kind*: PrefilterKind
  byte1*: char
  prefix*: string
  offset*: int
  offset2*: int
  anchor*: char
  firstAlpha*: bool
  gapFirst*: bool
  fastStarts*: bool
  runGroups*: int
  skipPairs*: bool
  tryAnchorPos*: bool
  lo*, hi*: char
  alt1*, alt2*: char
  alts*: seq[char]
  shape*: PatternShape
  literalEndPc*: int
```

## proc extractPrefilter

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/regex/prefilter.nim#L658) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-c1dad1d66df2.html#s-2985b2e57c7b)

```nim
proc extractPrefilter(prog: Program): Prefilter
```

```text
Prefilter with a nullability guard. A nullable pattern can match
empty at a skipped offset, so every position must be verified: only
a start anchor still filters soundly, and shape fast paths are off.
(Skipping is only unsound for emptiness; the verifiers themselves
handle empty matches correctly.)

Programs using (?i)/(?m)/(?s) semantics get no prefilter at all:
candidate generation is byte-exact (literal scans, first-byte
hints), which is unsound once case folding or line anchors apply.
```

## proc nextCandidate

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/regex/prefilter.nim#L678) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-c1dad1d66df2.html#s-004f4729b7f5)

```nim
proc nextCandidate(pf: Prefilter, input: string, pos, inputLen: int): int {.inline.}
```

```text
Given a prefilter and an input position, return the next position at
or after pos that could possibly match, or inputLen+1 if no such position exists.
```
