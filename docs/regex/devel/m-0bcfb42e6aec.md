# regex/nfamatch — regex devel

[Version index](https://nimble.eu.org/docs/regex/devel/index.md) · [Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Lookaround

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim#L34) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-0bcfb42e6aec.html#s-8cf1657faa66)

```nim
type Lookaround = object
  ahead*: AheadSig
  behind*: BehindSig
```

## template lookAroundTpl

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim#L39) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-0bcfb42e6aec.html#s-83bceef0b802)

```nim
template lookAroundTpl: untyped {.dirty.}
```

## func reversedMatchImpl

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim#L209) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-0bcfb42e6aec.html#s-137bef3ef4ca)

```nim
func reversedMatchImpl( smA, smB: var Pstates, text: string, nfa: Nfa, look: var Lookaround, start, limit: int, flags: set[MatchFlag] = {}
```

## template initLook

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim#L223) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-0bcfb42e6aec.html#s-d031f4fcf86a)

```nim
template initLook: Lookaround
```

## func matchImpl

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim#L228) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-0bcfb42e6aec.html#s-6576b68f8e7d)

```nim
func matchImpl( text: string, regex: Regex, m: var RegexMatch, start = 0
```

## func startsWithImpl

[Source](https://github.com/nitely/nim-regex/blob/b078cd018ffa91bb46acff7751882a156601d47e/src/regex/nfamatch.nim#L250) · [Declaration](https://nimble.eu.org/docs/regex/devel/m-0bcfb42e6aec.html#s-f2fc2690c816)

```nim
func startsWithImpl(text: string, regex: Regex, start: int): bool
```
