# openparser/qr/common — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type QrError

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L13) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-578420da14ec)

```nim
type QrError = object of ValueError
```

```text
Raised for malformed QR input, undecodable symbols and capacity overflow.
```

## type QrEcLevel

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L16) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-04ce8e168da5)

```nim
type QrEcLevel = enum
```

```text
Error correction level. Recovery capability grows from L to H.
```

## type QrMode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L23) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-17246a7d4901)

```nim
type QrMode = enum
```

```text
Segment encodation modes defined by ISO/IEC 18004.
```

## type QrFamily

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L35) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-6b446617f717)

```nim
type QrFamily = enum
```

```text
QR symbology families supported by this package.
```

## type GrayImage

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L42) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-8fdfd9d450da)

```nim
type GrayImage = object
  width*: int
  height*: int
  pixels*: seq[uint8]
```

```text
8-bit grayscale pixel buffer, row-major, top-left origin.
```

## type QrMatrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L48) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-8ea6328377c0)

```nim
type QrMatrix = object
  width*: int
  height*: int
  modules*: seq[bool]
```

```text
Module grid of a decoded or generated symbol.
`true` marks a dark module. Row-major storage.
```

## type BitBuffer

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-3a6d77857866)

```nim
type BitBuffer = object
```

```text
MSB-first packed bit accumulator used by every QR encoder.
```

## func initQrMatrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L60) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-15a9b3ca5f5a)

```nim
func initQrMatrix(width, height: int): QrMatrix
```

## func initSquareQrMatrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L63) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-174115840ca1)

```nim
func initSquareQrMatrix(size: int): QrMatrix
```

## func \[\]

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L66) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-ce9a3e4a486f)

```nim
func `[]`(m: QrMatrix, x, y: int): bool {.inline.}
```

## func \[\]=

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L69) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-055546042068)

```nim
func `[]=`(m: var QrMatrix, x, y: int, v: bool) {.inline.}
```

## func $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L72) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-c0562d9d3b0a)

```nim
func `$`(m: QrMatrix): string
```

```text
ASCII preview of the matrix (`■` for dark modules, a space for
light ones) suitable for terminals.
```

## func initGrayImage

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L82) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-929d22067b5c)

```nim
func initGrayImage(width, height: int): GrayImage
```

## func grayAt

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L85) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-2030fca251d2)

```nim
func grayAt(img: GrayImage, x, y: int): uint8 {.inline.}
```

## func initBitBuffer

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L90) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-c6efd683eb8a)

```nim
func initBitBuffer(capHint = 64): BitBuffer
```

## func bitLen

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L93) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-1037d0a3cfc8)

```nim
func bitLen(b: BitBuffer): int {.inline.}
```

## func bitAt

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L96) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-ab8f1ea296f8)

```nim
func bitAt(b: BitBuffer, i: int): bool {.inline.}
```

## func appendBit

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L99) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-2031bf18f300)

```nim
func appendBit(b: var BitBuffer, bit: bool) {.inline.}
```

## func appendBits

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L106) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-32a6e4d75624)

```nim
func appendBits(b: var BitBuffer, value: uint32, count: int) {.inline.}
```

```text
Appends the low `count` bits of `value`, most significant bit first.
```

## func appendBits

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L112) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-4144c14968d2)

```nim
func appendBits(b: var BitBuffer, value: int, count: int) {.inline.}
```

## func appendByte

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L115) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-316d0c5b3912)

```nim
func appendByte(b: var BitBuffer, value: uint8) {.inline.}
```

## func appendBytes

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L118) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-d91289d0f709)

```nim
func appendBytes(b: var BitBuffer, values: openArray[byte])
```

## func append

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L122) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-468fe0e8f655)

```nim
func append(b: var BitBuffer, other: BitBuffer)
```

```text
Copies all valid bits of `other`, honouring its partial final byte.
```

## func toSeq

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/common.nim#L133) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f954defb8c5c.html#s-efa80292ca0f)

```nim
func toSeq(b: BitBuffer): seq[byte]
```

```text
Copy of the underlying byte storage (last partial byte included).
```
