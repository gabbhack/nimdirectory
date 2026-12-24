# openparser/gettext/po — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Span

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L4) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-e6f819e781a6)

```nim
type Span = object
  a*: int
  b*: int
```

```text
Half-open byte span in the mapped file: [a, b)
```

## type PoCommentKind

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L9) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-daea65898d7c)

```nim
type PoCommentKind = enum
```

## type PoComment

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L17) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-bbd34363c7d3)

```nim
type PoComment = object
  kind*: PoCommentKind
  text*: Span
```

## type PoStringField

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L21) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-58f409a5c0c6)

```nim
type PoStringField = object
  chunks*: seq[Span]
```

```text
String is stored as multiple quoted chunks.
```

## type PoMsgStr

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L25) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-61808b2d4264)

```nim
type PoMsgStr = object
  idx*: int
  value*: PoStringField
```

## type PoEntry

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L29) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-d894bc889bd4)

```nim
type PoEntry = object
  line*: int
  obsolete*: bool
  comments*: seq[PoComment]
  prevMsgctxt*: PoStringField
  prevMsgid*: PoStringField
  prevMsgidPlural*: PoStringField
  msgctxt*: PoStringField
  msgid*: PoStringField
  msgidPlural*: PoStringField
  msgstr*: seq[PoMsgStr]
```

```text
Represents a single entry in the .po file, which may contain `msgctxt`,
`msgid`, `msgid_plural`, and multiple `msgstr` forms, along with comments.
```

## type PoCatalog

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L61) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-40b0fa32e2f6)

```nim
type PoCatalog = ref object
  mf*: MemFile
  data*: ptr UncheckedArray[char]
  len*: int
  entries*: seq[PoEntry]
```

```text
Represents a parsed .po file, backed by a memory-mapped file for efficient access.
The `entries` field contains the parsed entries, while `data` and `len` provide
access to the raw file contents for lazy decoding of strings.
```

## type PoParseError

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L70) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-e1c17081554b)

```nim
type PoParseError = object of CatchableError
```

```text
Represents an error that occurred during parsing of a .po file
```

## proc toString

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L115) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-2e8d45e1f29d)

```nim
proc toString(cat: PoCatalog; s: Span): string
```

## proc decodeField

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L263) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-4d925e5c0b75)

```nim
proc decodeField(cat: PoCatalog; f: PoStringField): string
```

## proc decodeMsgStr

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L270) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-e13cf6900f47)

```nim
proc decodeMsgStr(cat: PoCatalog; e: PoEntry; idx = 0): string
```

## proc openPoCatalog

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L473) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-32a22d41e3fa)

```nim
proc openPoCatalog(path: string): PoCatalog
```

```text
Open a .po file and parse its contents into a PoCatalog structure
The file is memory-mapped for efficient access.
```

## proc close

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L483) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-0619e2bdea24)

```nim
proc close(cat: PoCatalog)
```

```text
Close the catalog and release resources. After this, the catalog should not be used.
```

## type PoCompiledMessage

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L509) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-53928f6bd966)

```nim
type PoCompiledMessage = object
  msgctxt*: string
  msgid*: string
  msgidPlural*: string
  forms*: seq[string]
```

## type PoCompiledCatalog

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L515) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-39cd3bd8303e)

```nim
type PoCompiledCatalog = object
  headers*: Table[string, string]
  nplurals*: int
  pluralExprRaw*: string
  messages*: seq[PoCompiledMessage]
  index*: Table[string, int]
```

## proc headerEntryIndex

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L801) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-04bac7996b10)

```nim
proc headerEntryIndex(cat: PoCatalog): int
```

```text
Return index of the canonical PO header entry:
msgid "" + msgstr[0] containing header lines.
```

## proc parsePoHeaders

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L812) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-d2ab8349d097)

```nim
proc parsePoHeaders(cat: PoCatalog): Table[string, string]
```

```text
Parse PO headers from the header entry (if present).
```

## proc compilePo

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L821) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-36e44feaed14)

```nim
proc compilePo(cat: PoCatalog; skipFuzzy = true): PoCompiledCatalog
```

## proc pluralIndex

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L877) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-322ac137e97f)

```nim
proc pluralIndex(cc: PoCompiledCatalog; n: int): int
```

## proc translate

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L884) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-3cca7267b362)

```nim
proc translate(cc: PoCompiledCatalog; msgid: string; msgctxt = ""): string
```

## proc ntranslate

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L891) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-85ac063d0219)

```nim
proc ntranslate(cc: PoCompiledCatalog; singular, plural: string; n: int; msgctxt = ""): string
```

## proc writeMoFile

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/gettext/po.nim#L901) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-fd2fdb255c47.html#s-80936c1bcad7)

```nim
proc writeMoFile(cat: PoCompiledCatalog; path: string)
```

```text
Write the compiled catalog to a GNU .mo file (little-endian, no hash table).
```
