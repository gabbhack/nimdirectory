# compiler/msgs — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc toCChar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L14) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-2d60a05290a4)

```nim
proc toCChar(c: char; result: var string)
```

## proc makeCString

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L25) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-bb9350062285)

```nim
proc makeCString(s: string): Rope
```

## proc fileInfoKnown

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L60) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-4baeb67d4e19)

```nim
proc fileInfoKnown(conf: ConfigRef; filename: AbsoluteFile): bool
```

## proc fileInfoIdx

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L69) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-947be3e9c9ad)

```nim
proc fileInfoIdx(conf: ConfigRef; filename: AbsoluteFile; isKnownFile: var bool): FileIndex
```

## proc fileInfoIdx

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L92) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-79bd56b23e70)

```nim
proc fileInfoIdx(conf: ConfigRef; filename: AbsoluteFile): FileIndex
```

## proc newLineInfo

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L96) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-181b07912c81)

```nim
proc newLineInfo(fileInfoIdx: FileIndex, line, col: int): TLineInfo
```

## proc newLineInfo

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L107) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-af7f12b5a298)

```nim
proc newLineInfo(conf: ConfigRef; filename: AbsoluteFile, line, col: int): TLineInfo {.inline.}
```

## proc suggestWriteln

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L117) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-4d72a591ebe7)

```nim
proc suggestWriteln(conf: ConfigRef; s: string)
```

## proc msgQuit

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L125) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-31f8c3d9ddad)

```nim
proc msgQuit(x: int8)
```

## proc msgQuit

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L126) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-d8a452ed265b)

```nim
proc msgQuit(x: string)
```

## proc suggestQuit

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L128) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-a7be0db083c8)

```nim
proc suggestQuit()
```

## const ColOffset

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L146) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-56523b7102a0)

```nim
const ColOffset   = 1
```

## proc getInfoContextLen

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L148) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-e5d8190c505f)

```nim
proc getInfoContextLen(conf: ConfigRef): int
```

## proc setInfoContextLen

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L149) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-7a18b9030cb2)

```nim
proc setInfoContextLen(conf: ConfigRef; L: int)
```

## proc pushInfoContext

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L151) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-d6830f9365ea)

```nim
proc pushInfoContext(conf: ConfigRef; info: TLineInfo; detail: string = "")
```

## proc popInfoContext

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L154) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-be50bd8f8608)

```nim
proc popInfoContext(conf: ConfigRef)
```

## proc getInfoContext

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L157) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-a4997ae50b61)

```nim
proc getInfoContext(conf: ConfigRef; index: int): TLineInfo
```

## template toFilename

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L166) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-aabcb49692b0)

```nim
template toFilename(conf: ConfigRef; fileIdx: FileIndex): string
```

## proc toProjPath

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L172) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-3ccf65c3f1ff)

```nim
proc toProjPath(conf: ConfigRef; fileIdx: FileIndex): string
```

## proc toFullPath

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L177) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-edfaee7143bb)

```nim
proc toFullPath(conf: ConfigRef; fileIdx: FileIndex): string
```

## proc setDirtyFile

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L183) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-652133c532ba)

```nim
proc setDirtyFile(conf: ConfigRef; fileIdx: FileIndex; filename: AbsoluteFile)
```

## proc setHash

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L188) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-cabd12a2ae36)

```nim
proc setHash(conf: ConfigRef; fileIdx: FileIndex; hash: string)
```

## proc getHash

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L192) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-9c9015e33648)

```nim
proc getHash(conf: ConfigRef; fileIdx: FileIndex): string
```

## proc toFullPathConsiderDirty

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L196) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-41b33199e894)

```nim
proc toFullPathConsiderDirty(conf: ConfigRef; fileIdx: FileIndex): AbsoluteFile
```

## template toFilename

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L204) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-5c13bc8bd2b9)

```nim
template toFilename(conf: ConfigRef; info: TLineInfo): string
```

## template toProjPath

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L207) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-ea971ede8672)

```nim
template toProjPath(conf: ConfigRef; info: TLineInfo): string
```

## template toFullPath

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L210) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-72576686518b)

```nim
template toFullPath(conf: ConfigRef; info: TLineInfo): string
```

## template toFullPathConsiderDirty

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L213) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-79dc6108a67d)

```nim
template toFullPathConsiderDirty(conf: ConfigRef; info: TLineInfo): string
```

## proc toMsgFilename

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L216) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-c88451dbec02)

```nim
proc toMsgFilename(conf: ConfigRef; info: FileIndex): string
```

## template toMsgFilename

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L227) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-f878e2e1dfb8)

```nim
template toMsgFilename(conf: ConfigRef; info: TLineInfo): string
```

## proc toLinenumber

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L230) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-5ead09c40388)

```nim
proc toLinenumber(info: TLineInfo): int {.inline.}
```

## proc toColumn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L233) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-96f1f40d127a)

```nim
proc toColumn(info: TLineInfo): int {.inline.}
```

## proc toFileLineCol

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L236) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-08a64142e7fd)

```nim
proc toFileLineCol(conf: ConfigRef; info: TLineInfo): string {.inline.}
```

## proc $

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L241) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-a77375486988)

```nim
proc `$`(conf: ConfigRef; info: TLineInfo): string
```

## proc $

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L243) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-dcc885b4cb04)

```nim
proc `$`(info: TLineInfo): string {.error.}
```

## proc ??

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L245) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-f68a8651fa00)

```nim
proc `??` (conf: ConfigRef; info: TLineInfo, filename: string): bool
```

## type MsgFlag

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L250) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-d97dba2c038c)

```nim
type MsgFlag = enum
```

```text
flags altering msgWriteln behavior
```

## type MsgFlags

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L253) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-84f1a94eea2a)

```nim
type MsgFlags = set[MsgFlag]
```

## proc msgWriteln

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L255) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-af7f4af92af3)

```nim
proc msgWriteln(conf: ConfigRef; s: string, flags: MsgFlags = {})
```

```text
Writes given message string to stderr by default.
If ``--stdout`` option is given, writes to stdout instead. If message hook
is present, then it is used to output message rather than stderr/stdout.
This behavior can be altered by given optional flags.
```

## template styledMsgWriteln

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L305) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-4fff8a081e04)

```nim
template styledMsgWriteln(args: varargs[typed])
```

## proc msgKindToString

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L326) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-4b70ca094beb)

```nim
proc msgKindToString(kind: TMsgKind): string
```

## proc log

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L336) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-712740a533ab)

```nim
proc log(s: string) {.procvar.}
```

## proc ==

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L367) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-e2660be68375)

```nim
proc `==`(a, b: TLineInfo): bool
```

## proc exactEquals

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L370) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-e04b13397030)

```nim
proc exactEquals(a, b: TLineInfo): bool
```

## proc rawMessage

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L399) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-e96b69d50fde)

```nim
proc rawMessage(conf: ConfigRef; msg: TMsgKind, args: openArray[string])
```

## proc rawMessage

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L442) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-855f4053a497)

```nim
proc rawMessage(conf: ConfigRef; msg: TMsgKind, arg: string)
```

## proc resetAttributes

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L445) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-2ea2be5d8be9)

```nim
proc resetAttributes(conf: ConfigRef)
```

## proc sourceLine

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L452) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-309e36f29141)

```nim
proc sourceLine(conf: ConfigRef; i: TLineInfo): string
```

## proc formatMsg

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L473) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-ece833433310)

```nim
proc formatMsg(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg: string): string
```

## proc fatal

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L533) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-da7ba6b0b841)

```nim
proc fatal(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg = "")
```

## proc globalError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L539) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-128fc3e4fbe4)

```nim
proc globalError(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg = "")
```

## proc globalError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L542) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-df9bb29a83b0)

```nim
proc globalError(conf: ConfigRef; info: TLineInfo, arg: string)
```

## proc localError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L545) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-5b8de52fc29c)

```nim
proc localError(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg = "")
```

## proc localError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L548) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-986436c1386c)

```nim
proc localError(conf: ConfigRef; info: TLineInfo, arg: string)
```

## proc localError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L551) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-d49e521eae76)

```nim
proc localError(conf: ConfigRef; info: TLineInfo, format: string, params: openArray[string])
```

## proc message

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L554) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-644c34636de5)

```nim
proc message(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg = "")
```

## proc internalError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L557) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-767ed89c75f0)

```nim
proc internalError(conf: ConfigRef; info: TLineInfo, errMsg: string)
```

## proc internalError

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L562) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-3e7899299731)

```nim
proc internalError(conf: ConfigRef; errMsg: string)
```

## template assertNotNil

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L567) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-85259367529a)

```nim
template assertNotNil(conf: ConfigRef; e): untyped
```

## template internalAssert

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L571) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-33d33986565f)

```nim
template internalAssert(conf: ConfigRef, e: bool)
```

## proc quotedFilename

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L574) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-8e7bf863b496)

```nim
proc quotedFilename(conf: ConfigRef; i: TLineInfo): Rope
```

## proc listWarnings

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L582) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-8387baab8c86)

```nim
proc listWarnings(conf: ConfigRef)
```

## proc listHints

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L590) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-6ff836fa5d0e)

```nim
proc listHints(conf: ConfigRef)
```

## proc lintReport

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/msgs.nim#L598) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-8d210fcad3e2.html#s-cfeb68534369)

```nim
proc lintReport(conf: ConfigRef; info: TLineInfo, beau, got: string)
```
