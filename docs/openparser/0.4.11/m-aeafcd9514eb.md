# openparser/regex/parser — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const MaxRepeatCount

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L10) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-7f62fc094994)

```nim
const MaxRepeatCount = 100_000
```

```text
Maximum allowed repetition count in {n}, {n,} and {n,m}; guards
against quantifier-expansion blowups at compile time.
```

## type RegexOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L15) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-34820c021c1e)

```nim
type RegexOptions = object
  caseInsensitive*: bool
  multiLine*: bool
  dotAll*: bool
  extended*: bool
```

```text
Compile-time flags. Also settable inline with `(?i)`, `(?m)`,
`(?s)`, `(?x)`, scoped forms `(?i:...)`, and negations `(?-i)`.
```

## type RegexNodeKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L23) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-7cc20bb1b2f5)

```nim
type RegexNodeKind = enum
```

## type RegexQuantifierKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L38) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-d5fcec449247)

```nim
type RegexQuantifierKind = enum
```

## type RegexNode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L44) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-49291aeb99f1)

```nim
type RegexNode {.acyclic.} = ref object
  line*, col*, pos*: int
  rxFlags*: RegexOptions
  kind*: RegexNodeKind
  ch*: char
  escape*: char
  children*: seq[RegexNode]
  capture*: bool
  index*: int
  groupName*: string
  atomic*: bool
  child*: RegexNode
  negated*: bool
  items*: seq[CharClassItem]
  qkind*: RegexQuantifierKind
  min*: int
  max*: int
  lazy*: bool
  possessive*: bool
  operand*: RegexNode
  negative*: bool
  behind*: bool
  body*: RegexNode
  refName*: string
  refIndex*: int
```

## type CharClassItem

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L80) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-9efdb94784e9)

```nim
type CharClassItem {.acyclic.} = object
  isRange*: bool
  lo*, hi*: char
  ch*: char
  isEscape*: bool
  escapeChar*: char
```

## type RegexParser

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L89) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-33877faecfac)

```nim
type RegexParser = object
  lexer*: RegexLexer
  current*: RegexToken
  prev*: RegexToken
  captureNames*: seq[string]
  flags*: RegexOptions
```

## proc defaultRegexOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L99) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-2ce3937fd88a)

```nim
proc defaultRegexOptions(): RegexOptions
```

```text
All flags off: case-sensitive, single-line, '.' excludes '\n',
whitespace in the pattern is literal.
```

## proc lookbehindWidth

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L554) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-e653d8af5802)

```nim
proc lookbehindWidth(n: RegexNode): tuple[ok: bool, width: int]
```

```text
Fixed byte width of a lookbehind body, when it has one. Variable-
width bodies (unbounded/ranged quantifiers, alternations whose
branches differ) are rejected: the VM evaluates lookbehind by
running the body anchored at `pos - width`.
```

## proc initRegexParser

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L916) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-5ca077c44b81)

```nim
proc initRegexParser(input: string; opts: RegexOptions): RegexParser
```

## proc initRegexParser

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L921) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-cafa59660357)

```nim
proc initRegexParser(mf: MemFile; opts: RegexOptions): RegexParser
```

## proc initRegexParser

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L926) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-a3fc840abd42)

```nim
proc initRegexParser(input: string): RegexParser
```

## proc initRegexParser

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L929) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-767d9b9756f5)

```nim
proc initRegexParser(mf: MemFile): RegexParser
```

## proc parse

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L932) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-fb9372596d49)

```nim
proc parse(p: var RegexParser): RegexNode
```

## proc close

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L940) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-12b495cbe938)

```nim
proc close(p: var RegexParser)
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L946) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-1ecbcf8bf108)

```nim
proc `$`(n: RegexNode, indent = 0): string
```

## proc captureCount

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/regex/parser.nim#L985) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-aeafcd9514eb.html#s-07f5e69411d5)

```nim
proc captureCount(p: RegexParser): lent int
```
