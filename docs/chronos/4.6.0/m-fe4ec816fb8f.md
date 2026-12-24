# chronos/apps/http/multipart — chronos 4.6.0

[Version index](https://nimble.eu.org/docs/chronos/4.6.0/index.md) · [Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type MultiPartSource

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L26) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-1c13bb042885)

```nim
type MultiPartSource {.pure.} = enum
```

## type MultiPartWriterState

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L29) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-a9b2eb9f1f5c)

```nim
type MultiPartWriterState {.pure.} = enum
```

## type MultiPartReader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L33) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-6b2c9bf8a99f)

```nim
type MultiPartReader = object
  kind*: MultiPartSource
  stream*: HttpBodyReader
```

## type MultiPartReaderRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L45) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-0eca2cca48ba)

```nim
type MultiPartReaderRef = ref MultiPartReader
```

## type MultiPartWriter

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L47) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-325d7e5d293b)

```nim
type MultiPartWriter = object
  kind*: MultiPartSource
  stream*: HttpBodyWriter
  buffer*: seq[byte]
  state*: MultiPartWriterState
```

## type MultiPartWriterRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L59) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-2de8e4221056)

```nim
type MultiPartWriterRef = ref MultiPartWriter
```

## type MultiPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L61) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-ea40fe8af741)

```nim
type MultiPart = object
  name*: string
  filename*: string
```

## type MultipartError

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L74) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-dec2a197afb0)

```nim
type MultipartError = object of HttpProtocolError
```

## type MultipartEOMError

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L75) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-f2c16cf4be3e)

```nim
type MultipartEOMError = object of MultipartError
```

## type BChar

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L77) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-a8d6a3e4ed52)

```nim
type BChar = byte | char
```

## proc init

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L123) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-a07ce2a42bc0)

```nim
proc init[A: BChar, B: BChar](mpt: typedesc[MultiPartReader], buffer: openArray[A], boundary: openArray[B]): MultiPartReader
```

```text
Create new MultiPartReader instance with `buffer` interface.

``buffer`` - is buffer which will be used to read data.
``boundary`` - is multipart boundary, this value must not be empty.
```

## proc new

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L146) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-5388b458f06f)

```nim
proc new[B: BChar]( mpt: typedesc[MultiPartReaderRef], stream: HttpBodyReader, boundary: openArray[B], partHeadersMaxSize = MaxMultipartHeaderSize): MultiPartReaderRef
```

```text
Create new MultiPartReader instance with `stream` interface.

``stream`` is stream used to read data.
``boundary`` is multipart boundary, this value must not be empty.
``partHeadersMaxSize`` is maximum size of multipart's headers.
```

## proc readPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L186) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-d005f42edd3f)

```nim
proc readPart(mpr: MultiPartReaderRef): Future[MultiPart] {.
```

## proc getBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L244) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-b7e727ecd455)

```nim
proc getBody(mp: MultiPart): Future[seq[byte]] {.
```

## proc consumeBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L256) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-764932753935)

```nim
proc consumeBody(mp: MultiPart) {.
```

## proc getBodyStream

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L268) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-eb96dc8bdb86)

```nim
proc getBodyStream(mp: MultiPart): HttpResult[AsyncStreamReader]
```

```text
Get multipart's ``mp`` stream, which can be used to obtain value of the
part.
```

## proc closeWait

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L277) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-a648e01e1a51)

```nim
proc closeWait(mp: MultiPart) {.async: (raises: []).}
```

```text
Close and release MultiPart's ``mp`` stream and resources.
```

## proc closeWait

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L285) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-57a7fede8278)

```nim
proc closeWait(mpr: MultiPartReaderRef) {.async: (raises: []).}
```

```text
Close and release MultiPartReader's ``mpr`` stream and resources.
```

## proc getBytes

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L293) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-e38009d7ad3e)

```nim
proc getBytes(mp: MultiPart): seq[byte]
```

```text
Returns value for MultiPart ``mp`` as sequence of bytes.
```

## proc getString

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L302) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-aaf3288eacdc)

```nim
proc getString(mp: MultiPart): string
```

```text
Returns value for MultiPart ``mp`` as string.
```

## proc atEoM

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L311) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-2a9608573f60)

```nim
proc atEoM(mpr: var MultiPartReader): bool
```

```text
Procedure returns ``true`` if MultiPartReader has reached the end of
multipart message.
```

## proc atEoM

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L320) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-d61b45558f56)

```nim
proc atEoM(mpr: MultiPartReaderRef): bool
```

```text
Procedure returns ``true`` if MultiPartReader has reached the end of
multipart message.
```

## proc getPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L329) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-0e7f182cf658)

```nim
proc getPart(mpr: var MultiPartReader): Result[MultiPart, string]
```

```text
Get multipart part from MultiPartReader instance.

This procedure will work only for MultiPartReader with buffer source.
```

## func isEmpty

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L419) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-611390bd8d5e)

```nim
func isEmpty(mp: MultiPart): bool
```

```text
Returns ``true`` is multipart ``mp`` is not initialized/filled yet.
```

## func getMultipartBoundary

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L435) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-6c297fb254cd)

```nim
func getMultipartBoundary(contentData: ContentTypeData): HttpResult[string]
```

```text
Returns ``multipart/form-data`` boundary value from ``Content-Type``
header.

The procedure carries out all the necessary checks:
  1) `boundary` value must be present.
  2) `boundary` value must be less then 70 characters length and
     all characters should be part of specific alphabet.
```

## proc init

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L474) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-2d1524e41e46)

```nim
proc init[B: BChar](mpt: typedesc[MultiPartWriter], boundary: openArray[B]): MultiPartWriter
```

```text
Create new MultiPartWriter instance with `buffer` interface.

``boundary`` - is multipart boundary, this value must not be empty.
```

## proc new

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L502) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-ff1e3ca9bb98)

```nim
proc new[B: BChar](mpt: typedesc[MultiPartWriterRef], stream: HttpBodyWriter, boundary: openArray[B]): MultiPartWriterRef
```

## proc begin

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L569) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-f251a48eda80)

```nim
proc begin(mpw: MultiPartWriterRef) {.
```

## proc begin

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L582) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-51b114d78bba)

```nim
proc begin(mpw: var MultiPartWriter)
```

```text
Starts multipart message form and write approprate markers to output
buffer.
```

## proc beginPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L591) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-4d9e296f2374)

```nim
proc beginPart(mpw: MultiPartWriterRef, name: string, filename: string, headers: HttpTable) {.
```

## proc beginPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L611) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-fb2eacda2846)

```nim
proc beginPart(mpw: var MultiPartWriter, name: string, filename: string, headers: HttpTable)
```

```text
Starts part of multipart message and write appropriate ``headers`` to the
output stream.

Note: `filename` and `name` arguments could be only ASCII strings.
```

## proc write

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L627) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-bfd5ed237e88)

```nim
proc write(mpw: MultiPartWriterRef, pbytes: pointer, nbytes: int) {.
```

## proc write

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L638) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-fd7b636436ac)

```nim
proc write(mpw: MultiPartWriterRef, data: seq[byte]) {.
```

## proc write

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L649) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-bf37dfa5f54a)

```nim
proc write(mpw: MultiPartWriterRef, data: string) {.
```

## proc write

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L660) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-9da18f89fcb6)

```nim
proc write(mpw: var MultiPartWriter, pbytes: pointer, nbytes: int)
```

```text
Write part's data ``data`` to the output stream.
```

## proc write

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L669) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-a07c23d934a4)

```nim
proc write(mpw: var MultiPartWriter, data: openArray[byte])
```

```text
Write part's data ``data`` to the output stream.
```

## proc write

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L675) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-95191cc7b538)

```nim
proc write(mpw: var MultiPartWriter, data: openArray[char])
```

```text
Write part's data ``data`` to the output stream.
```

## proc finishPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L681) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-dafe75b57093)

```nim
proc finishPart(mpw: MultiPartWriterRef) {.
```

## proc finishPart

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L692) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-051157190493)

```nim
proc finishPart(mpw: var MultiPartWriter)
```

```text
Finish multipart's message part and send proper markers to output stream.
```

## proc finish

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L700) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-9a19a1bea015)

```nim
proc finish(mpw: MultiPartWriterRef) {.
```

## proc finish

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/multipart.nim#L713) · [Declaration](https://nimble.eu.org/docs/chronos/4.6.0/m-fe4ec816fb8f.html#s-aba52e234a72)

```nim
proc finish(mpw: var MultiPartWriter): seq[byte]
```

```text
Finish multipart's message form and send finishing markers to the output
stream.
```
