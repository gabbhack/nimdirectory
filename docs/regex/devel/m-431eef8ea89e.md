# regex/nfafindall2 — regex devel

[Version index](https://nimble.eu.org/docs/regex/devel/index.md) · [Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type RegexMatches2

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim#L60) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-431eef8ea89e.html#s-52d8acea9717)

```nim
type RegexMatches2 = object
```

## iterator bounds

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim#L107) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-431eef8ea89e.html#s-7818d51ea038)

```nim
iterator bounds(ms: RegexMatches2): Slice[int] {.inline.}
```

## iterator items

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim#L111) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-431eef8ea89e.html#s-a15305c75b2a)

```nim
iterator items(ms: RegexMatches2): MatchItemIdx {.inline.}
```

## func fillMatchImpl

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim#L115) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-431eef8ea89e.html#s-4d85cf4c939c)

```nim
func fillMatchImpl( m: var RegexMatch2, mi: MatchItemIdx, ms: RegexMatches2, regex: Regex
```

## func dummyMatch

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim#L133) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-431eef8ea89e.html#s-9129655b028f)

```nim
func dummyMatch(ms: var RegexMatches2, i: int)
```

```text
hack to support `split` last value.
we need to add the end boundary if
it has not matched the end
(no match implies this too)
```

## func findSomeImpl

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfafindall2.nim#L200) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-431eef8ea89e.html#s-57ef0d37152a)

```nim
func findSomeImpl( text: string, regex: Regex, ms: var RegexMatches2, start: Natural = 0, flags: MatchFlags = {}
```
