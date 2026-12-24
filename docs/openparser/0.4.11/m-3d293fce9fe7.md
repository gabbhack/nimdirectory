# openparser/qr/sqrc — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const sqrcPrefixCompat

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L31) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-daf4686566fd)

```nim
const sqrcPrefixCompat = "SQRC1:"
```

## const sqrcPrefixExtended

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L32) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-f46fcf3f1780)

```nim
const sqrcPrefixExtended = "SQRC2:"
```

## proc sealPrivate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L42) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-eb0f43c64da8)

```nim
proc sealPrivate(privateData: string, key: openArray[byte], publicData = "", extended = false): string
```

## proc openPrivate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L60) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-ed7203f6bb68)

```nim
proc openPrivate(blob: string, key: openArray[byte], publicData = "", extended = false): string
```

## proc buildSqrcPayload

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L86) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-6108bd3b661d)

```nim
proc buildSqrcPayload(publicData, privateData: string, key: openArray[byte], extended = false): string
```

## proc encodeSqrc

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L97) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-84264caff642)

```nim
proc encodeSqrc(publicData, privateData: string, key: openArray[byte], options = defaultQrEncodeOptions(), extended = false): QrMatrix
```

## proc splitSqrcText

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L107) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-e95bd6b317be)

```nim
proc splitSqrcText(text: string): tuple[extended: bool, blob: string, publicData: string] {.
```

## type SqrcOpenResult

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L123) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-6513f8d73c5b)

```nim
type SqrcOpenResult = object
  ok*: bool
  publicText*: string
  privateText*: string
  scannedText*: string
```

```text
Outcome of opening a SQRC payload.
```

## proc decodeSqrcText

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L133) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-04d0f3d967d4)

```nim
proc decodeSqrcText(text: string, key: openArray[byte]): SqrcOpenResult
```

```text
Opens a SQRC payload obtained from any scanner or decoder.
On success `text` holds the public data and `privateText` the
decrypted private data.
```

## proc decodeSqrcMatrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/sqrc.nim#L147) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-3d293fce9fe7.html#s-c120534f620e)

```nim
proc decodeSqrcMatrix(m: QrMatrix, key: openArray[byte]): SqrcOpenResult
```

```text
Decodes a Model 2 grid and opens its SQRC payload in one step.
```
