# nimterop/treesitter/api — nimterop 0.6.12

[Version index](https://nimble.eu.org/docs/nimterop/0.6.12/index.md) · [Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const TREE\_SITTER\_LANGUAGE\_VERSION

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L33) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-99bba01574a1)

```nim
const TREE_SITTER_LANGUAGE_VERSION = 11
```

## const TREE\_SITTER\_MIN\_COMPATIBLE\_LANGUAGE\_VERSION

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-03ae6e41c118)

```nim
const TREE_SITTER_MIN_COMPATIBLE_LANGUAGE_VERSION = 9
```

## const TSInputEncodingUTF8

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-235743f7021d)

```nim
const TSInputEncodingUTF8 = (0).TSInputEncoding
```

## const TSInputEncodingUTF16

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L36) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-6feb597813f2)

```nim
const TSInputEncodingUTF16 = (TSInputEncodingUTF8 + 1).TSInputEncoding
```

## const TSSymbolTypeRegular

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L37) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-fcc5dd557582)

```nim
const TSSymbolTypeRegular = (0).TSSymbolType
```

## const TSSymbolTypeAnonymous

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-367d2315b9b1)

```nim
const TSSymbolTypeAnonymous = (TSSymbolTypeRegular + 1).TSSymbolType
```

## const TSSymbolTypeAuxiliary

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-6e6c38d8131c)

```nim
const TSSymbolTypeAuxiliary = (TSSymbolTypeAnonymous + 1).TSSymbolType
```

## const TSLogTypeParse

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-71ee4a5e6d01)

```nim
const TSLogTypeParse = (0).TSLogType
```

## const TSLogTypeLex

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L41) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2a1437c915f2)

```nim
const TSLogTypeLex = (TSLogTypeParse + 1).TSLogType
```

## const TSQueryPredicateStepTypeDone

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L42) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2a7d90780bae)

```nim
const TSQueryPredicateStepTypeDone = (0).TSQueryPredicateStepType
```

## const TSQueryPredicateStepTypeCapture

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L43) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4e364a25f75e)

```nim
const TSQueryPredicateStepTypeCapture = (TSQueryPredicateStepTypeDone + 1).TSQueryPredicateStepType
```

## const TSQueryPredicateStepTypeString

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L44) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-09bf7fd7d844)

```nim
const TSQueryPredicateStepTypeString = (TSQueryPredicateStepTypeCapture + 1).TSQueryPredicateStepType
```

## const TSQueryErrorNone

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L45) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4b224e0d90ec)

```nim
const TSQueryErrorNone = (0).TSQueryError
```

## const TSQueryErrorSyntax

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L46) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2fc753cc9ac8)

```nim
const TSQueryErrorSyntax = (TSQueryErrorNone + 1).TSQueryError
```

## const TSQueryErrorNodeType

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L47) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-c6abd2d1c584)

```nim
const TSQueryErrorNodeType = (TSQueryErrorSyntax + 1).TSQueryError
```

## const TSQueryErrorField

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-e55b91fde4b3)

```nim
const TSQueryErrorField = (TSQueryErrorNodeType + 1).TSQueryError
```

## const TSQueryErrorCapture

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L49) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-f2e118f7f5b6)

```nim
const TSQueryErrorCapture = (TSQueryErrorField + 1).TSQueryError
```

## type TSSymbol

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-3ee7cdd7a249)

```nim
type TSSymbol {.importc, impapiHdr.} = uint16
```

## type TSFieldId

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L53) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-7904b0d81be6)

```nim
type TSFieldId {.importc, impapiHdr.} = uint16
```

## type TSLanguage

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L54) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-250a9adaf4d1)

```nim
type TSLanguage {.importc, impapiHdr, incompleteStruct.} = object
```

## type TSParser

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-d9d14a3291d1)

```nim
type TSParser {.importc, impapiHdr, incompleteStruct.} = object
```

## type TSTree

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L56) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-8de843f648bf)

```nim
type TSTree {.importc, impapiHdr, incompleteStruct.} = object
```

## type TSQuery

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L57) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-71a830b6b729)

```nim
type TSQuery {.importc, impapiHdr, incompleteStruct.} = object
```

## type TSQueryCursor

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L58) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-7c6eb4014815)

```nim
type TSQueryCursor {.importc, impapiHdr, incompleteStruct.} = object
```

## type TSPoint

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L59) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-7e8d9888ee82)

```nim
type TSPoint {.bycopy, importc, impapiHdr.} = object
  row*: uint32
  column*: uint32
```

## type TSRange

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L63) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-6384074147e6)

```nim
type TSRange {.bycopy, importc, impapiHdr.} = object
  start_point*: TSPoint
  end_point*: TSPoint
  start_byte*: uint32
  end_byte*: uint32
```

## type TSInput

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L69) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1333e33bd41b)

```nim
type TSInput {.bycopy, importc, impapiHdr.} = object
  payload*: pointer
  read*: proc (payload: pointer; byte_index: uint32; position: TSPoint;
  encoding*: TSInputEncoding
```

## type TSLogger

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L75) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2ff5ce9e8f78)

```nim
type TSLogger {.bycopy, importc, impapiHdr.} = object
  payload*: pointer
  log*: proc (payload: pointer; a2: TSLogType; a3: cstring) {.cdecl.}
```

## type TSInputEdit

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L79) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-cbd1114eec78)

```nim
type TSInputEdit {.bycopy, importc, impapiHdr.} = object
  start_byte*: uint32
  old_end_byte*: uint32
  new_end_byte*: uint32
  start_point*: TSPoint
  old_end_point*: TSPoint
  new_end_point*: TSPoint
```

## type TSNode

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L87) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4b6234fca517)

```nim
type TSNode {.bycopy, importc, impapiHdr.} = object
  context*: array[4, uint32]
  id*: pointer
  tree*: ptr TSTree
```

## type TSTreeCursor

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L92) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-ca198547c9ee)

```nim
type TSTreeCursor {.bycopy, importc, impapiHdr.} = object
  tree*: pointer
  id*: pointer
  context*: array[2, uint32]
```

## type TSQueryCapture

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L97) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-806c901fd6d6)

```nim
type TSQueryCapture {.bycopy, importc, impapiHdr.} = object
  node*: TSNode
  index*: uint32
```

## type TSQueryMatch

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L101) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-b7149cb9063d)

```nim
type TSQueryMatch {.bycopy, importc, impapiHdr.} = object
  id*: uint32
  pattern_index*: uint16
  capture_count*: uint16
  captures*: ptr TSQueryCapture
```

## type TSQueryPredicateStep

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L107) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-876ad9ba98b3)

```nim
type TSQueryPredicateStep {.bycopy, importc, impapiHdr.} = object
  `type`*: TSQueryPredicateStepType
  value_id*: uint32
```

## proc ts\_parser\_new

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L111) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-48b71dc637f9)

```nim
proc ts_parser_new(): ptr TSParser {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_delete

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-285fb6457ee9)

```nim
proc ts_parser_delete(parser: ptr TSParser) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_set\_language

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L113) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-a055faf27588)

```nim
proc ts_parser_set_language(self: ptr TSParser; language: ptr TSLanguage): bool {.
```

## proc ts\_parser\_language

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L115) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-356d3424877f)

```nim
proc ts_parser_language(self: ptr TSParser): ptr TSLanguage {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_set\_included\_ranges

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L116) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-365cb542a259)

```nim
proc ts_parser_set_included_ranges(self: ptr TSParser; ranges: ptr TSRange; length: uint32) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_included\_ranges

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L118) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-642afed0e33d)

```nim
proc ts_parser_included_ranges(self: ptr TSParser; length: ptr uint32): ptr TSRange {.
```

## proc ts\_parser\_parse

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L120) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-c6a9da2b4e3c)

```nim
proc ts_parser_parse(self: ptr TSParser; old_tree: ptr TSTree; input: TSInput): ptr TSTree {.
```

## proc ts\_parser\_parse\_string

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L122) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-33dbd78c7097)

```nim
proc ts_parser_parse_string(self: ptr TSParser; old_tree: ptr TSTree; string: cstring; length: uint32): ptr TSTree {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_parse\_string\_encoding

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L124) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4b6c4d38d8f7)

```nim
proc ts_parser_parse_string_encoding(self: ptr TSParser; old_tree: ptr TSTree; string: cstring; length: uint32; encoding: TSInputEncoding): ptr TSTree {.
```

## proc ts\_parser\_reset

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L128) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-61e22e3effc1)

```nim
proc ts_parser_reset(self: ptr TSParser) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_set\_timeout\_micros

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L129) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-a9ae59a24e85)

```nim
proc ts_parser_set_timeout_micros(self: ptr TSParser; timeout: uint64) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_timeout\_micros

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L131) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-81350d3fb6ae)

```nim
proc ts_parser_timeout_micros(self: ptr TSParser): uint64 {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_set\_cancellation\_flag

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L132) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-b544d90f0566)

```nim
proc ts_parser_set_cancellation_flag(self: ptr TSParser; flag: ptr uint) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_cancellation\_flag

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L134) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-61a6d61c5ac5)

```nim
proc ts_parser_cancellation_flag(self: ptr TSParser): ptr uint {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_set\_logger

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L136) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-81802973fdaa)

```nim
proc ts_parser_set_logger(self: ptr TSParser; logger: TSLogger) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_logger

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L138) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-f315e037fbdd)

```nim
proc ts_parser_logger(self: ptr TSParser): TSLogger {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_print\_dot\_graphs

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L139) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-0e77bec224f2)

```nim
proc ts_parser_print_dot_graphs(self: ptr TSParser; file: cint) {.importc, cdecl, impapiHdr.}
```

## proc ts\_parser\_halt\_on\_error

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L141) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1ba5896d726b)

```nim
proc ts_parser_halt_on_error(self: ptr TSParser; halt: bool) {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_copy

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L143) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2994be0c328b)

```nim
proc ts_tree_copy(self: ptr TSTree): ptr TSTree {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_delete

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L144) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-212576bb1e63)

```nim
proc ts_tree_delete(self: ptr TSTree) {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_root\_node

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L145) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-d13b7f669368)

```nim
proc ts_tree_root_node(self: ptr TSTree): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_language

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L146) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-22ef569238d1)

```nim
proc ts_tree_language(a1: ptr TSTree): ptr TSLanguage {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_edit

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L147) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-5eabb0819ea7)

```nim
proc ts_tree_edit(self: ptr TSTree; edit: ptr TSInputEdit) {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_get\_changed\_ranges

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L148) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-737ad60aaa50)

```nim
proc ts_tree_get_changed_ranges(old_tree: ptr TSTree; new_tree: ptr TSTree; length: ptr uint32): ptr TSRange {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_print\_dot\_graph

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L151) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2ecb495564dc)

```nim
proc ts_tree_print_dot_graph(a1: ptr TSTree; a2: File) {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_type

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L152) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-ce8308ef2dff)

```nim
proc ts_node_type(a1: TSNode): cstring {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_symbol

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L153) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-513efd83cd7b)

```nim
proc ts_node_symbol(a1: TSNode): TSSymbol {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_start\_byte

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L154) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-7bd4bc749056)

```nim
proc ts_node_start_byte(a1: TSNode): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_start\_point

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L155) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-bdc9eea9afda)

```nim
proc ts_node_start_point(a1: TSNode): TSPoint {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_end\_byte

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L156) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-090ea7a7eee9)

```nim
proc ts_node_end_byte(a1: TSNode): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_end\_point

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L157) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-16fcd37ccf0e)

```nim
proc ts_node_end_point(a1: TSNode): TSPoint {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_string

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L158) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2b2c44cc16aa)

```nim
proc ts_node_string(a1: TSNode): cstring {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_is\_null

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L159) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2be755a1a36c)

```nim
proc ts_node_is_null(a1: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_is\_named

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L160) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-c1b9d802bdd0)

```nim
proc ts_node_is_named(a1: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_is\_missing

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L161) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-021ce9ee1358)

```nim
proc ts_node_is_missing(a1: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_is\_extra

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L162) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-9ea0d99dbe9e)

```nim
proc ts_node_is_extra(a1: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_has\_changes

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L163) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4dfe7470704a)

```nim
proc ts_node_has_changes(a1: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_has\_error

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L164) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-ea0321ca1d1a)

```nim
proc ts_node_has_error(a1: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_parent

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L165) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-757b6e36045a)

```nim
proc ts_node_parent(a1: TSNode): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_child

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L166) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-bbcba345142f)

```nim
proc ts_node_child(a1: TSNode; a2: uint32): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_child\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L167) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-53c2de332d74)

```nim
proc ts_node_child_count(a1: TSNode): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_named\_child

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L168) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-404ec75a98b5)

```nim
proc ts_node_named_child(a1: TSNode; a2: uint32): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_named\_child\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L169) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-ec93da69d9c1)

```nim
proc ts_node_named_child_count(a1: TSNode): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_child\_by\_field\_name

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L170) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1e73bd44101f)

```nim
proc ts_node_child_by_field_name(self: TSNode; field_name: cstring; field_name_length: uint32): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_child\_by\_field\_id

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L173) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-9ddc519691f1)

```nim
proc ts_node_child_by_field_id(a1: TSNode; a2: TSFieldId): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_next\_sibling

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L175) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-fda68adb84db)

```nim
proc ts_node_next_sibling(a1: TSNode): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_prev\_sibling

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L176) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-115abc463f7a)

```nim
proc ts_node_prev_sibling(a1: TSNode): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_next\_named\_sibling

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L177) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-a7176f28b65c)

```nim
proc ts_node_next_named_sibling(a1: TSNode): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_prev\_named\_sibling

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L178) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-22407be2067c)

```nim
proc ts_node_prev_named_sibling(a1: TSNode): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_first\_child\_for\_byte

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L179) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-5bf48cf2926f)

```nim
proc ts_node_first_child_for_byte(a1: TSNode; a2: uint32): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_first\_named\_child\_for\_byte

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L181) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-fce67b535474)

```nim
proc ts_node_first_named_child_for_byte(a1: TSNode; a2: uint32): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_descendant\_for\_byte\_range

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L183) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-c47e7aef8b46)

```nim
proc ts_node_descendant_for_byte_range(a1: TSNode; a2: uint32; a3: uint32): TSNode {.
```

## proc ts\_node\_descendant\_for\_point\_range

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L185) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-66283f566164)

```nim
proc ts_node_descendant_for_point_range(a1: TSNode; a2: TSPoint; a3: TSPoint): TSNode {.
```

## proc ts\_node\_named\_descendant\_for\_byte\_range

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L187) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-f960af1a030c)

```nim
proc ts_node_named_descendant_for_byte_range(a1: TSNode; a2: uint32; a3: uint32): TSNode {.
```

## proc ts\_node\_named\_descendant\_for\_point\_range

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L189) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-29acc6c4d5d7)

```nim
proc ts_node_named_descendant_for_point_range(a1: TSNode; a2: TSPoint; a3: TSPoint): TSNode {.
```

## proc ts\_node\_edit

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L191) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1d0f92a6db45)

```nim
proc ts_node_edit(a1: ptr TSNode; a2: ptr TSInputEdit) {.importc, cdecl, impapiHdr.}
```

## proc ts\_node\_eq

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L192) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4df7081faa29)

```nim
proc ts_node_eq(a1: TSNode; a2: TSNode): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_new

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L193) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1aed8211cc6c)

```nim
proc ts_tree_cursor_new(a1: TSNode): TSTreeCursor {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_delete

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L194) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-395d157d32c5)

```nim
proc ts_tree_cursor_delete(a1: ptr TSTreeCursor) {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_reset

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L195) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1dad3f674374)

```nim
proc ts_tree_cursor_reset(a1: ptr TSTreeCursor; a2: TSNode) {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_current\_node

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L196) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4fe48f7d9dec)

```nim
proc ts_tree_cursor_current_node(a1: ptr TSTreeCursor): TSNode {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_current\_field\_name

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L198) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-80a48218fbd0)

```nim
proc ts_tree_cursor_current_field_name(a1: ptr TSTreeCursor): cstring {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_current\_field\_id

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L200) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-5c77ed9121eb)

```nim
proc ts_tree_cursor_current_field_id(a1: ptr TSTreeCursor): TSFieldId {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_goto\_parent

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L202) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-8d218d5a06d0)

```nim
proc ts_tree_cursor_goto_parent(a1: ptr TSTreeCursor): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_goto\_next\_sibling

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L204) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-0e2c91ee80f5)

```nim
proc ts_tree_cursor_goto_next_sibling(a1: ptr TSTreeCursor): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_goto\_first\_child

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L206) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-57bb98ba0253)

```nim
proc ts_tree_cursor_goto_first_child(a1: ptr TSTreeCursor): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_tree\_cursor\_goto\_first\_child\_for\_byte

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L208) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-9c3020714051)

```nim
proc ts_tree_cursor_goto_first_child_for_byte(a1: ptr TSTreeCursor; a2: uint32): int64 {.
```

## proc ts\_tree\_cursor\_copy

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L210) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4dd5e0473076)

```nim
proc ts_tree_cursor_copy(a1: ptr TSTreeCursor): TSTreeCursor {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_new

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L212) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-52b6b3d2d1cd)

```nim
proc ts_query_new(language: ptr TSLanguage; source: cstring; source_len: uint32; error_offset: ptr uint32; error_type: ptr TSQueryError): ptr TSQuery {.
```

## proc ts\_query\_delete

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L215) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4a07f88381e5)

```nim
proc ts_query_delete(a1: ptr TSQuery) {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_pattern\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L216) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-eabcc683347c)

```nim
proc ts_query_pattern_count(a1: ptr TSQuery): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_capture\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L217) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4c8a7dd1760b)

```nim
proc ts_query_capture_count(a1: ptr TSQuery): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_string\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L218) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-94501ffa32cc)

```nim
proc ts_query_string_count(a1: ptr TSQuery): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_start\_byte\_for\_pattern

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L219) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-21e878b0220e)

```nim
proc ts_query_start_byte_for_pattern(a1: ptr TSQuery; a2: uint32): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_predicates\_for\_pattern

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L221) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2303994eed9b)

```nim
proc ts_query_predicates_for_pattern(self: ptr TSQuery; pattern_index: uint32; length: ptr uint32): ptr TSQueryPredicateStep {.
```

## proc ts\_query\_capture\_name\_for\_id

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L224) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-95bcbcdf4e83)

```nim
proc ts_query_capture_name_for_id(a1: ptr TSQuery; id: uint32; length: ptr uint32): cstring {.
```

## proc ts\_query\_string\_value\_for\_id

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L226) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-43da5eeffa86)

```nim
proc ts_query_string_value_for_id(a1: ptr TSQuery; id: uint32; length: ptr uint32): cstring {.
```

## proc ts\_query\_disable\_capture

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L228) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-b0ef519eb5b3)

```nim
proc ts_query_disable_capture(a1: ptr TSQuery; a2: cstring; a3: uint32) {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_cursor\_new

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L230) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-0b9dc73d2869)

```nim
proc ts_query_cursor_new(): ptr TSQueryCursor {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_cursor\_delete

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L231) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-edb2b593d9ad)

```nim
proc ts_query_cursor_delete(a1: ptr TSQueryCursor) {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_cursor\_exec

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L232) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2e77f8a46fdf)

```nim
proc ts_query_cursor_exec(a1: ptr TSQueryCursor; a2: ptr TSQuery; a3: TSNode) {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_cursor\_set\_byte\_range

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L234) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-066772537b12)

```nim
proc ts_query_cursor_set_byte_range(a1: ptr TSQueryCursor; a2: uint32; a3: uint32) {.
```

## proc ts\_query\_cursor\_set\_point\_range

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L236) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1c0ca5df454e)

```nim
proc ts_query_cursor_set_point_range(a1: ptr TSQueryCursor; a2: TSPoint; a3: TSPoint) {.
```

## proc ts\_query\_cursor\_next\_match

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L238) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-2e39b3a434cf)

```nim
proc ts_query_cursor_next_match(a1: ptr TSQueryCursor; match: ptr TSQueryMatch): bool {.
```

## proc ts\_query\_cursor\_remove\_match

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L240) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-96119d99b384)

```nim
proc ts_query_cursor_remove_match(a1: ptr TSQueryCursor; id: uint32) {.importc, cdecl, impapiHdr.}
```

## proc ts\_query\_cursor\_next\_capture

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L242) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-f6c59bca34c6)

```nim
proc ts_query_cursor_next_capture(a1: ptr TSQueryCursor; match: ptr TSQueryMatch; capture_index: ptr uint32): bool {.importc, cdecl, impapiHdr.}
```

## proc ts\_language\_symbol\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L245) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-581f4b689a7c)

```nim
proc ts_language_symbol_count(a1: ptr TSLanguage): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_language\_symbol\_name

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L246) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-1a1667a07f87)

```nim
proc ts_language_symbol_name(a1: ptr TSLanguage; a2: TSSymbol): cstring {.importc, cdecl, impapiHdr.}
```

## proc ts\_language\_symbol\_for\_name

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L248) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-120fc228d9f0)

```nim
proc ts_language_symbol_for_name(self: ptr TSLanguage; string: cstring; length: uint32; is_named: bool): TSSymbol {.importc, cdecl, impapiHdr.}
```

## proc ts\_language\_field\_count

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L251) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-b747dc74fab2)

```nim
proc ts_language_field_count(a1: ptr TSLanguage): uint32 {.importc, cdecl, impapiHdr.}
```

## proc ts\_language\_field\_name\_for\_id

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L252) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-9f67dc7d2543)

```nim
proc ts_language_field_name_for_id(a1: ptr TSLanguage; a2: TSFieldId): cstring {.
```

## proc ts\_language\_field\_id\_for\_name

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L254) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-00958e2206f5)

```nim
proc ts_language_field_id_for_name(a1: ptr TSLanguage; a2: cstring; a3: uint32): TSFieldId {.
```

## proc ts\_language\_symbol\_type

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L256) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-520137a2097d)

```nim
proc ts_language_symbol_type(a1: ptr TSLanguage; a2: TSSymbol): TSSymbolType {.
```

## proc ts\_language\_version

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/treesitter/api.nim#L258) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-7d30a2edae06.html#s-4ddd71d392ab)

```nim
proc ts_language_version(a1: ptr TSLanguage): uint32 {.importc, cdecl, impapiHdr.}
```
