# regex/litopt — regex 0.27.0

[Version index](https://nimble.eu.org/docs/regex/0.27.0/index.md) · [Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex/litopt.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LitOpt

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex/litopt.nim#L251) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-cd0c4d4ead01.html#s-d2c70d99012c)

```nim
type LitOpt = object
  lit*: Rune
  lits*: string
  bytelits*: string
  nfa*: Nfa
```

## func canOpt

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex/litopt.nim#L257) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-cd0c4d4ead01.html#s-ec71c45b8f3d)

```nim
func canOpt(litOpt: LitOpt): bool
```

## func litopt3

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex/litopt.nim#L260) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-cd0c4d4ead01.html#s-e2015f2e78fd)

```nim
func litopt3(exp: RpnExp, flags: RegexFlags = {}): LitOpt
```
