# openparser/nif/ast — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type OpenParserNifError

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L13) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-3b31ca90c987)

```nim
type OpenParserNifError = object of CatchableError
```

## type NifOptions

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L15) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-6263847f47a4)

```nim
type NifOptions = ref object
  moduleSuffix*: string
  expandGlobalSymbols*: bool
  maxDepth*: int
  preserveComments*: bool
  skipUnknownDirectives*: bool
  allowLineBased*: bool
```

```text
Parser options
```

## type NifLineInfo

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L32) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-f624974bb8d9)

```nim
type NifLineInfo = object
  colDiff*: int
  lineDiff*: int
  hasLineDiff*: bool
  filename*: Option[string]
  rawCol*: string
  rawLine*: string
  rawFilename*: string
  hasAt*: bool
  hasTildeShorthand*: bool
  hasFilename*: bool
```

```text
Absolute or diff-based? Spec stores diffs relative to parent.
We keep decoded signed ints; raw base62 kept for round-trip.
```

## type NifSuffix

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L46) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-3a3c673b10ae)

```nim
type NifSuffix = object
  lineInfo*: Option[NifLineInfo]
  comment*: Option[string]
  rawLineInfo*: string
  rawComment*: string
```

```text
`Suffix ::= LineInfo? Comment?` directly after atom/tag with no ws
```

## type NifNodeKind

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L53) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-16dfc10a9ca4)

```nim
type NifNodeKind = enum
```

## type NifNode

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L66) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-bc199f4be6d1)

```nim
type NifNode {.acyclic.} = ref object
  lineInfo*: Option[NifLineInfo]
  comment*: Option[string]
  rawComment*: string
  rawSuffix*: string
  kind*: NifNodeKind
  ident*: string
  rawIdent*: string
  symbol*: string
  rawSymbol*: string
  symDef*: string
  rawSymDef*: string
  intVal*: int64
  rawInt*: string
  uintVal*: uint64
  rawUInt*: string
  floatVal*: float64
  rawFloat*: string
  charVal*: string
  rawChar*: string
  strVal*: string
  rawStr*: string
  tag*: string
  rawTag*: string
  tagLineInfo*: Option[NifLineInfo]
  tagComment*: Option[string]
  rawTagSuffix*: string
  children*: seq[NifNode]
```

```text
A single NIF node. Compound nodes carry `tag`+`children`.
Atoms carry value fields. Every node may carry suffix.
```

## type NifModule

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L108) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-d42c3b256c36)

```nim
type NifModule = seq[NifNode]
```

```text
A NIF file is `Node+` — directives + root compound(s)
```

## type NifIndexEntry

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L111) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-0b82ed500825)

```nim
type NifIndexEntry = object
  symbol*: string
  offsetDiff*: int
  offsetAbs*: int
  visibility*: string
```

## proc defaultNifOptions

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L117) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-65807caa1f0b)

```nim
proc defaultNifOptions(): NifOptions
```

## proc isDirectiveTag

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L126) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-8172136789d3)

```nim
proc isDirectiveTag(tag: string): bool
```

## iterator items

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L129) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-45fb58dae322)

```nim
iterator items(node: NifNode): NifNode
```

```text
Yield each child of a compound or directive node.
`for child in node` resolves to this iterator.
```

## iterator pairs

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L136) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-00e5a2e5a951)

```nim
iterator pairs(node: NifNode): (int, NifNode)
```

```text
Yield `(index, child)` for each child of a compound or directive node.
`for i, child in node` resolves to this iterator.
```

## proc newNifEmpty

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L143) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-bdadfc4f4368)

```nim
proc newNifEmpty(suffix = NifSuffix()): NifNode
```

## proc newNifIdent

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L149) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-61d94c28315a)

```nim
proc newNifIdent(ident, raw: string, suffix = NifSuffix()): NifNode
```

## proc newNifSymbol

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L154) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-fad543eadde3)

```nim
proc newNifSymbol(sym, raw: string, suffix = NifSuffix()): NifNode
```

## proc newNifSymbolDef

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L159) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-b03941cb73c1)

```nim
proc newNifSymbolDef(sym, raw: string, suffix = NifSuffix()): NifNode
```

## proc newNifCompound

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L164) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-73201446958f)

```nim
proc newNifCompound(tag, rawTag: string, children: seq[NifNode] = @[], tagLI: Option[NifLineInfo] = none(NifLineInfo), tagCmt: Option[string] = none(string)): NifNode
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L174) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-bff18ad73c7d)

```nim
proc `$`(n: NifNode): string
```

## proc isNifDirective

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L220) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-ced23bf71540)

```nim
proc isNifDirective(n: NifNode): bool
```

## proc directiveName

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L223) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-76fa14fda86e)

```nim
proc directiveName(n: NifNode): string
```

## proc getStrVal

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L226) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-fc004076952a)

```nim
proc getStrVal(n: NifNode): string
```

## proc getIdentVal

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/ast.nim#L229) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-6bfbf19d4d30.html#s-105d364a405f)

```nim
proc getIdentVal(n: NifNode): string
```
