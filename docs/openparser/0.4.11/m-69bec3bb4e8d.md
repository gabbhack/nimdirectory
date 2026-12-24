# openparser/regex/vm — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Captures

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L13) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-21b1ba2f5f1e)

```nim
type Captures    = seq[int]
```

## type CaptureGroup

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L15) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-0cca5f0d2cde)

```nim
type CaptureGroup = object
  index*: int
  start*: int
  stop*: int
  matched*: bool
```

## type MatchResult

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L21) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-7fd329b458ac)

```nim
type MatchResult = object
  matched*: bool
  start*: int
  stop*: int
  captures*: Captures
```

## type Replacer

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L27) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-1afc27d11714)

```nim
type Replacer = proc(m: MatchResult, input: string): string {.closure.}
```

```text
Callback for `replace`: given a match, return its replacement text.
```

## type RegexVM

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L52) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-347422f0377b)

```nim
type RegexVM = object
```

## proc noMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L89) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-006ab5136ecd)

```nim
proc noMatch(): MatchResult {.inline.}
```

## proc initRegexVM

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L158) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-5226e6baeaae)

```nim
proc initRegexVM(prog: Program): RegexVM
```

## proc closeRegexVM

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L171) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-89cfcc14c91c)

```nim
proc closeRegexVM(vm: var RegexVM)
```

```text
Release JIT resources held by the VM. Safe to call multiple times.
```

## proc match

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1094) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-89fc30d43863)

```nim
proc match(vm: var RegexVM, input: string): MatchResult
```

```text
Anchored full match: must start at 0 AND consume the whole string.
```

## proc find

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1165) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-d91aa668c3ca)

```nim
proc find(vm: var RegexVM, input: string, startPos: int): MatchResult
```

```text
Leftmost match at or after `startPos`, using SIMD prefilter/shape
checks to skip positions and JIT native code (when compiled) to
verify the survivors. Anchors still refer to the whole input:
`^` matches only at offset 0 (or after '\n' with (?m)), never at
`startPos` itself.
```

## proc find

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1278) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-4b46a6848f86)

```nim
proc find(vm: var RegexVM, input: string): MatchResult
```

```text
Leftmost match anywhere in input. See `find(vm, input, startPos)`.
```

## iterator matches

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1282) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-63ee5473f327)

```nim
iterator matches(vm: var RegexVM, input: string, startPos: int): MatchResult
```

```text
Yield all non-overlapping matches at or after `startPos`, using SIMD
prefilter/shape checks to skip positions and JIT native code (when
compiled) to verify the survivors. Anchors still refer to the whole
input (see `find`). This is the body implementation; `findAll`
collects it directly so the hot path stays a single inlined loop
(nesting an iterator inside the public no-startPos wrapper turned
the inner loop into a closure iterator and taxed every match).
```

## iterator matches

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1451) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-9f4913911527)

```nim
iterator matches(vm: var RegexVM, input: string): MatchResult
```

```text
Yield all non-overlapping matches in input. `findAll` collects the
startPos iterator directly; this wrapper exists for call-site
symmetry with `find(vm, input)`.
```

## proc findAll

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1458) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-95bf8ab39adf)

```nim
proc findAll(vm: var RegexVM, input: string, startPos: int): seq[MatchResult]
```

```text
Find all non-overlapping matches at or after `startPos`.
```

## proc findAll

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1463) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-df8b0c1fa003)

```nim
proc findAll(vm: var RegexVM, input: string): seq[MatchResult]
```

```text
Find all non-overlapping matches in input. Collects `matches`.
```

## proc groupCount

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1467) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-248abafc20cc)

```nim
proc groupCount(m: MatchResult): int {.inline.}
```

```text
Number of capture groups (not counting the whole match at idx 0).
```

## proc group

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1471) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-762bd66eecb8)

```nim
proc group(m: MatchResult, idx: int): CaptureGroup
```

## proc str

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1490) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-3c18bf4726be)

```nim
proc str(g: CaptureGroup, input: string): string {.inline.}
```

```text
Extract the substring for a CaptureGroup.
```

## proc groupStr

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1495) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-cca410be50e5)

```nim
proc groupStr(m: MatchResult, input: string, idx: int): string
```

```text
Convenience: extract capture group string directly.
idx = 0 → whole match.
```

## proc groups

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1500) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-06ea2a86e25d)

```nim
proc groups(m: MatchResult, input: string): seq[string]
```

```text
All capture groups as strings, index 1..n.
An unmatched optional group is returned as "".
```

## proc allGroups

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1508) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-06ba75f0f14b)

```nim
proc allGroups(m: MatchResult, input: string): seq[CaptureGroup]
```

```text
All groups including whole match at [0].
```

## iterator eachGroup

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1515) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-f2645c3be087)

```nim
iterator eachGroup(m: MatchResult, input: string): (int, string)
```

```text
Yields (index, text) for every capture group 1..n.
```

## proc replace

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1597) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-9180392eea9a)

```nim
proc replace(vm: var RegexVM, input: string, repl: string): string
```

```text
Replace every non-overlapping match in `input` with the expanded
template `repl` (see `expandTemplate` for `$1`/`${name}` syntax).
Raises `OpenParserRegexError` on invalid template references.
```

## proc replace

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1609) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-5f07ca107614)

```nim
proc replace(vm: var RegexVM, input: string, repl: Replacer): string
```

```text
Replace every match with `repl(m, input)` for each match `m`.
```

## proc replaceFirst

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1619) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-ba8425d7f871)

```nim
proc replaceFirst(vm: var RegexVM, input: string, repl: string): string
```

```text
Replace only the first match; input is returned unchanged when
there is no match.
```

## proc replaceFirst

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1627) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-2b1e6077943a)

```nim
proc replaceFirst(vm: var RegexVM, input: string, repl: Replacer): string
```

## proc split

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1633) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-d2873a94b380)

```nim
proc split(vm: var RegexVM, input: string, maxsplit: int = -1): seq[string]
```

```text
Split `input` at every non-overlapping match; the pieces between
matches are returned (leading/trailing empty pieces are kept).
`maxsplit` < 0 means unlimited; otherwise at most that many splits.
```

## proc isMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1646) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-a85456838af6)

```nim
proc isMatch(vm: var RegexVM, input: string): bool
```

```text
True when the pattern matches anywhere in `input`.
```

## proc fullMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1650) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-04a885cdae08)

```nim
proc fullMatch(vm: var RegexVM, input: string): bool
```

```text
True when the pattern matches the whole of `input` (same test as
the `match` proc, without building a MatchResult).
```

## proc quoteMeta

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1655) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-f7fbc57724e1)

```nim
proc quoteMeta(s: string): string
```

```text
Escape regex metacharacters in `s` so the result is a pattern
fragment matching `s` literally. Newlines/tabs/CRs are emitted as
`\n`/`\t`/`\r` escapes; all other bytes pass through.
```

## proc match

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1673) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-5d800a303c6a)

```nim
proc match(pattern, input: string; opts: RegexOptions): MatchResult
```

## proc match

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1678) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-45dee5c474aa)

```nim
proc match(pattern, input: string): MatchResult
```

## proc find

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1681) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-6fa6b612df65)

```nim
proc find(pattern, input: string; opts: RegexOptions): MatchResult
```

## proc find

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1686) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-e916a067e9f9)

```nim
proc find(pattern, input: string): MatchResult
```

## iterator matches

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1689) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-f2b4aa9e39ce)

```nim
iterator matches(pattern, input: string; opts: RegexOptions): MatchResult
```

```text
Yield all non-overlapping matches of `pattern` in `input`.
`findAll` collects this iterator.
```

## iterator matches

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1697) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-d8c84777abe8)

```nim
iterator matches(pattern, input: string): MatchResult
```

## proc findAll

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1701) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-34e91e2429e7)

```nim
proc findAll(pattern, input: string; opts: RegexOptions): seq[MatchResult]
```

## proc findAll

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1704) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-15b15c065ebc)

```nim
proc findAll(pattern, input: string): seq[MatchResult]
```

## proc replace

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1707) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-16ee9efbb4e1)

```nim
proc replace(pattern, input, repl: string; opts: RegexOptions): string
```

```text
Replace every match of `pattern` in `input` (template `repl`).
```

## proc replaceAll

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1713) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-2e3d38cc567c)

```nim
proc replaceAll(pattern, input, repl: string): string
```

```text
Replace every match of `pattern` in `input`. Named `replaceAll`
(not `replace`) so bare calls stay unambiguous next to
`strutils.replace`; the 4-arg `replace(..., opts)` form also exists.
```

## proc replace

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1719) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-db0d013b0086)

```nim
proc replace(pattern, input: string; repl: Replacer): string
```

## proc replaceFirst

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1724) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-68163159feb4)

```nim
proc replaceFirst(pattern, input, repl: string; opts: RegexOptions): string
```

## proc replaceFirst

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1730) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-9d849673b738)

```nim
proc replaceFirst(pattern, input, repl: string): string
```

## proc regexSplit

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1733) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-b0e3632af7fa)

```nim
proc regexSplit(pattern, input: string; opts: RegexOptions): seq[string]
```

```text
Split `input` at every match of `pattern` (see `split` on RegexVM).
```

## proc regexSplit

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1739) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-0c1788b3e3a6)

```nim
proc regexSplit(pattern, input: string): seq[string]
```

## proc isMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1742) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-c60994636fb9)

```nim
proc isMatch(pattern, input: string; opts: RegexOptions): bool
```

## proc isMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1747) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-501a0232dfa4)

```nim
proc isMatch(pattern, input: string): bool
```

## proc fullMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1750) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-228446e36d81)

```nim
proc fullMatch(pattern, input: string; opts: RegexOptions): bool
```

## proc fullMatch

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/vm.nim#L1755) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-69bec3bb4e8d.html#s-fd05db53784e)

```nim
proc fullMatch(pattern, input: string): bool
```
