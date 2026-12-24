# npeg/common — npeg 1.3.0

[Version index](https://nimble.eu.org/docs/npeg/1.3.0/index.md) · [Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

## const npegPattMaxLen

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L12) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-878b74dd2dcd)

```nim
npegPattMaxLen {.intdefine.} = 4096
```

## const npegInlineMaxLen

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L13) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-b7749032b37e)

```nim
npegInlineMaxLen {.intdefine.} = 30
```

## const npegRetStackSize

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L14) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-7ebc6417bd19)

```nim
npegRetStackSize {.intdefine.} = 1024
```

## const npegBackStackSize

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L15) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-ac8a31c6c13d)

```nim
npegBackStackSize {.intdefine.} = 1024
```

## const npegOptimize

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L16) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-7e9cfe3b267b)

```nim
npegOptimize {.intdefine.} = 255
```

## const npegDebug

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L17) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-2e690aa1eee3)

```nim
npegDebug = false
```

## const npegTrace

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L18) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-d65e555c3abc)

```nim
npegTrace = false
```

## const npegExpand

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L19) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-307768a91432)

```nim
npegExpand = false
```

## const npegGraph

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L20) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-6b6ba0f8bccc)

```nim
npegGraph = false
```

## const npegGcsafe

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L21) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-cc3289d35ef3)

```nim
npegGcsafe = false
```

## const npegStacktrace

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L22) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-4ae91c53a81d)

```nim
npegStacktrace = false
```

## const npegOptSets

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L27) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-03bf653f9aac)

```nim
npegOptSets = true
```

## const npegOptHeadFail

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L28) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-1871c42769b0)

```nim
npegOptHeadFail = true
```

## const npegOptCapShift

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L29) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-51187874a95d)

```nim
npegOptCapShift = true
```

## const npegOptChoiceCommit

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L30) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-4289ce1474dc)

```nim
npegOptChoiceCommit = true
```

## type NPegException

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L34) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-d700bdfd0dea)

```nim
NPegException = object of CatchableError
  matchLen*: int
  matchMax*: int
```

## type NPegParseError

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L38) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-d132317eccce)

```nim
NPegParseError = object of NPegException
```

## type NPegStackOverflowError

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L39) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-6f59093bc60f)

```nim
NPegStackOverflowError = object of NPegException
```

## type NPegUnknownBackrefError

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L40) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-e1918e5ec279)

```nim
NPegUnknownBackrefError = object of NPegException
```

## type NPegCaptureOutOfRangeError

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L41) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-ffcfafa00498)

```nim
NPegCaptureOutOfRangeError = object of NPegException
```

## type CapFrameType

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L43) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-b67671485ee4)

```nim
CapFrameType = enum
  cftOpen, cftClose
```

## type CapKind

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L45) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-eaec0159c198)

```nim
CapKind = enum
  ckVal, ckPushed, ckCodeBlock, ckRef
```

## type CapFrame

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L51) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-78ed91788093)

```nim
CapFrame[S] = object
  cft*: CapFrameType
  name*: string
  si*: int
  ck*: CapKind
  when S is char:
    sPushed*: string
  else:
    sPushed*: S
```

## type Ref

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L61) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-37ed0b3f64b9)

```nim
Ref = object
  key*: string
  val*: string
```

## type Opcode

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L65) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-91f67727f1a7)

```nim
Opcode = enum
  opChr, opLit, opSet, opAny, opNop, opSpan, opChoice, opCommit, opCall, opJump,
  opReturn, opFail, opCapOpen, opCapClose, opBackref, opErr, opPrecPush,
  opPrecPop
```

## type CharSet

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L85) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-bc80deadc4fd)

```nim
CharSet = set[char]
```

## type Assoc

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L87) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-06cf276d5533)

```nim
Assoc = enum
  assocLeft, assocRight
```

## type Inst

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L89) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-d87affc5dfaf)

```nim
Inst = object
  case op*: Opcode
  of opChoice, opCommit:
    ipOffset*: int
    siOffset*: int
  of opChr:
    ch*: char
  of opLit:
    lit*: NimNode
  of opCall, opJump:
    callLabel*: string
    callOffset*: int
  of opSet, opSpan:
    cs*: CharSet
  of opCapOpen, opCapClose:
    capKind*: CapKind
    capAction*: NimNode
    capName*: string
    capSiOffset*: int
  of opErr:
    msg*: string
  of opFail, opReturn, opAny, opNop, opPrecPop:
    nil
  of opBackref:
    refName*: string
  of opPrecPush:
    prec*: int
    assoc*: Assoc
  failOffset*: int
  name*: string
  nimNode*: NimNode
  indent*: int
```

## type Patt

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L123) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-ebdaa5ccf47d)

```nim
Patt = seq[Inst]
```

## type Symbol

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L125) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-fc05b647c04f)

```nim
Symbol = object
  ip*: int
  name*: string
  repr*: string
  lineInfo*: LineInfo
```

## type SymTab

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L131) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-09048e84d4ae)

```nim
SymTab = object
  syms*: seq[Symbol]
```

## type Rule

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L134) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-8a0ea7284788)

```nim
Rule = object
  name*: string
  patt*: Patt
  repr*: string
  lineInfo*: LineInfo
```

## type Program

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L140) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-427de4f990f2)

```nim
Program = object
  patt*: Patt
  symTab*: SymTab
```

## type Template

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L144) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-08eaaa845242)

```nim
Template = ref object
  name*: string
  args*: seq[string]
  code*: NimNode
```

## type Grammar

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L149) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-0576ff9f9cc2)

```nim
Grammar = ref object
  rules*: Table[string, Rule]
  templates*: Table[string, Template]
```

## proc add

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L157) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-f7ccefd8da10)

```nim
proc add(s: var SymTab; ip: int; name: string; repr: string = "";
         lineInfo: LineInfo = LineInfo()) {.raises: [], tags: [], forbids: [].}
```

## proc \`\[\]\`

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L161) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-c0e74c435e95)

```nim
proc `[]`(s: SymTab; ip: int): Symbol {.raises: [], tags: [], forbids: [].}
```

## proc \`\[\]\`

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L166) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-69f604e5bc33)

```nim
proc `[]`(s: SymTab; name: string): Symbol {.raises: [], tags: [], forbids: [].}
```

## proc contains

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L171) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-ca3d3476b0af)

```nim
proc contains(s: SymTab; ip: int): bool {.raises: [], tags: [], forbids: [].}
```

## proc contains

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L176) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-cc3b053e183b)

```nim
proc contains(s: SymTab; name: string): bool {.raises: [], tags: [], forbids: [].}
```

## proc setKrakNode

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L188) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-4ffdbc4c4e7c)

```nim
proc setKrakNode(n: NimNode) {.raises: [], tags: [], forbids: [].}
```

## template krak

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L191) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-9afc76ab4e2e)

```nim
template krak(n: NimNode; msg: string)
```

## template krak

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L194) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-37b3118386a1)

```nim
template krak(msg: string)
```

## proc subStrCmp

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L202) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-4bbaff41189f)

```nim
proc subStrCmp(s: openArray[char]; slen: int; si: int; s2: string): bool {.
    raises: [], tags: [], forbids: [].}
```

## proc subIStrCmp

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L211) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-d02f3e0b0a5a)

```nim
proc subIStrCmp(s: openArray[char]; slen: int; si: int; s2: string): bool {.
    raises: [], tags: [], forbids: [].}
```

## proc truncate

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L220) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-13afc26fbdcc)

```nim
proc truncate(s: string; len: int): string {.raises: [], tags: [], forbids: [].}
```

## proc flattenChoice

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L229) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-9d5be6910652)

```nim
proc flattenChoice(n: NimNode; nChoice: NimNode = nil): NimNode {.
    raises: [Exception], tags: [RootEffect], forbids: [].}
```

## proc escapeChar

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L248) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-bfd51d8f462e)

```nim
proc escapeChar(c: char): string {.raises: [KeyError], tags: [], forbids: [].}
```

## proc dumpSet

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L257) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-5e18d4544c3a)

```nim
proc dumpSet(cs: CharSet): string {.raises: [KeyError], tags: [], forbids: [].}
```

## proc dumpSubject

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L275) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-52e29f424b4b)

```nim
proc dumpSubject[S](s: openArray[S]; o: int = 0; l: int = 1024): string
```

## proc \`$\`

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L289) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-cd044f18aee6)

```nim
proc `$`(i: Inst; ip = 0): string {.raises: [KeyError], tags: [], forbids: [].}
```

## proc \`$\`

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L314) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-a3a0e4878084)

```nim
proc `$`(program: Program): string {.raises: [KeyError], tags: [], forbids: [].}
```

## proc slice

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L321) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-098d2acdf2ef)

```nim
proc slice(s: openArray[char]; iFrom, iTo: int): string {.raises: [], tags: [],
    forbids: [].}
```

## proc slice

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L327) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-8867980df9ca)

```nim
proc slice[S](s: openArray[S]; iFrom, iTo: int): S
```

## proc \`$\`

[Source](https://github.com/zevv/npeg/blob/409f6796d0e880b3f0222c964d1da7de6e450811/src/npeg/common.nim#L330) · [Declaration](https://nimble.eu.org/docs/npeg/1.3.0/m-9a3b3e5efe0c.html#s-28dd13524ba2)

```nim
proc `$`(t: Template): string {.raises: [], tags: [], forbids: [].}
```
