# prologue/core/contenttype — prologue 0.6.8

[Version index](https://nimble.eu.org/docs/prologue/0.6.8/index.md) · [Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/contenttype.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import prologue/core/contenttype

import std/tables
let mediaType = parseContentType("text/plain; charset=\"utf-8\"")
doAssert mediaType.mainType == "text"
doAssert mediaType.subType == "plain"
doAssert mediaType.parameters.len == 1
doAssert mediaType.parameters["charset"] == "utf-8"
```

## type MediaType

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/contenttype.nim#L4) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a3edb2dc4349.html#s-f1ce21842eb4)

```nim
type MediaType = object
  mainType*: string
  subType*: string
  parameters*: Table[string, string]
```

## proc parseContentType

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/contenttype.nim#L21) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a3edb2dc4349.html#s-f0fdf35c8a11)

```nim
proc parseContentType(headerValue: string): MediaType
```

```text
Parses a Content-Type header according to RFC 7230, RFC 2045, and RFC 2046.
Returns a MediaType object containing the main type, sub type, and parameters.
```

## proc $

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/contenttype.nim#L111) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a3edb2dc4349.html#s-9b296c5f8efe)

```nim
proc `$`(mediaType: MediaType): string
```

```text
Convert MediaType to string representation
```
