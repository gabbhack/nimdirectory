# openparser/qr/model2 — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const alnumCharset

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L20) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-a80f233d4ab8)

```nim
const alnumCharset = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:"
```

```text
Alphanumeric mode alphabet, index equals the encoded value.
```

## type QrEncodeOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L60) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-45c78c3f8500)

```nim
type QrEncodeOptions = object
  ecLevel*: QrEcLevel = ecMedium
  minVersion*: int = 1
  maxVersion*: int = 40
  mask*: int = -1
  eci*: int = 0
  structuredAppend*: tuple[enabled: bool, index, total: int, parity: uint8] =
```

```text
Tunables accepted by every Model 2 entry point.
```

## func defaultQrEncodeOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L77) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-c2d50975a00e)

```nim
func defaultQrEncodeOptions(): QrEncodeOptions
```

## proc numDataCodewords

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L91) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-15e5f3c5636e)

```nim
proc numDataCodewords(ver: int, ecl: QrEcLevel): int {.inline.}
```

```text
Data codeword capacity of `ver` at error correction level `ecl`.
```

## proc alignmentPositions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L96) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-3ee2537b53be)

```nim
proc alignmentPositions(ver: int): seq[int]
```

```text
Center coordinates of alignment patterns for `ver`, ascending.
```

## type QrSegment

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L119) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-9c03d2264278)

```nim
type QrSegment = object
  mode*: QrMode
  nchars*: int
  bits*: BitBuffer
```

```text
One encodation segment: mode tag, ISO character count and payload
bits (header fields excluded, they are added during assembly).
```

## proc makeNumeric

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L129) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-1af65fe3565a)

```nim
proc makeNumeric(digits: string): QrSegment
```

```text
Numeric segment; every character must be an ASCII digit.
```

## proc makeAlphanumeric

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L153) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-e3f7fce62859)

```nim
proc makeAlphanumeric(text: string): QrSegment
```

```text
Alphanumeric segment over `alnumCharset`.
```

## proc makeBytes

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L168) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-07d488aeddfb)

```nim
proc makeBytes(data: openArray[byte]): QrSegment
```

```text
Byte segment over raw bytes (UTF-8 text lands here unchanged).
```

## proc makeBytes

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L173) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-b66e86f9c78a)

```nim
proc makeBytes(text: string): QrSegment {.inline.}
```

## proc makeKanji

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L176) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-2de37b5dfbcf)

```nim
proc makeKanji(sjis: openArray[byte]): QrSegment
```

```text
Kanji segment over raw Shift-JIS double-byte characters.
Values must fall in 0x8140-0x9FFC or 0xE040-0xEBBF.
```

## proc makeEci

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L193) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-c1dfe5e2f857)

```nim
proc makeEci(assignmentNumber: int): QrSegment
```

```text
ECI header segment carrying `assignmentNumber` (0x000000-0xFFFF).
```

## proc makeTerminator

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L209) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-c202679fdf57)

```nim
proc makeTerminator(): QrSegment {.inline.}
```

```text
Empty terminator segment (mode 0000, zero bits of payload).
```

## proc sjisBytes

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L234) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-d823e546eb8f)

```nim
proc sjisBytes(s: string): seq[byte]
```

```text
Shift-JIS encoding of `s` restricted to JIS X 0208 characters.
Raises QrError for characters outside the generated table.
```

## proc toSegments

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L245) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-a3df33bd1952)

```nim
proc toSegments(s: string): seq[QrSegment]
```

```text
Chooses a compact encodation for `s`: Numeric when the whole input
is digits, Alphanumeric when the alphabet suffices, otherwise the
text splits into Kanji runs (two or more characters) surrounded by
Byte runs. This keeps header overhead low without a full cost model.
```

## proc penaltyScore

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L463) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-d5e814eccf17)

```nim
proc penaltyScore(m: QrMatrix): int
```

```text
Mask penalty score (N1-N4); shared by the Model 1 encoder.
```

## proc structuredAppendParity

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L506) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-af39b9ab72f4)

```nim
proc structuredAppendParity(codewords: openArray[byte]): uint8
```

```text
Structured Append parity byte: XOR over the data codewords of the
complete logical message (all symbols of the set combined).
```

## proc encodeQrSegments

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L516) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-19bb1ebad3e9)

```nim
proc encodeQrSegments(segsInput: openArray[QrSegment], options: QrEncodeOptions = defaultQrEncodeOptions()): QrMatrix
```

```text
Builds the smallest permitted Model 2 symbol carrying `segsInput`.
ECI and Structured Append headers are prepended when requested.
```

## proc encodeQr

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L589) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-5d5ac108552b)

```nim
proc encodeQr(text: string, options: QrEncodeOptions = defaultQrEncodeOptions()): QrMatrix
```

```text
Encodes `text` with automatic segmentation (Kanji where beneficial).
```

## proc encodeQrBytes

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L594) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-97d60c308df9)

```nim
proc encodeQrBytes(data: openArray[byte], options: QrEncodeOptions = defaultQrEncodeOptions()): QrMatrix
```

```text
Encodes raw bytes as a single Byte-mode segment.
```

## type QrDecodedSegment

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L602) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-273b4ceb014b)

```nim
type QrDecodedSegment = object
  mode*: QrMode
  nchars*: int
  data*: seq[byte]
```

```text
One parsed segment of a decoded symbol.
```

## type QrDecodeResult

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L611) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-ce9c840cabc7)

```nim
type QrDecodeResult = object
  ok*: bool
  family*: QrFamily
  version*: int
  ecLevel*: QrEcLevel
  mask*: int
  eci*: int
  structuredAppend*: tuple[enabled: bool, index, total: int, parity: uint8]
  segments*: seq[QrDecodedSegment]
  text*: string
  matrix*: QrMatrix
```

```text
Outcome of decoding a Model 2 symbol.
```

## func reservedMap

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L627) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-848f8e0837c7)

```nim
func reservedMap(ver: int): seq[bool]
```

```text
Function/reserved module map for `ver` in row-major order. Shared by
the encoder placement and the decoder extraction.
```

## proc extractCodewords

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L734) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-49eaf6b7147f)

```nim
proc extractCodewords(m: QrMatrix, ver: int, mask: int): seq[uint8]
```

```text
Walks the zigzag, unmasks on the fly and returns the interleaved
codeword stream.
```

## proc deinterleave

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L759) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-00c49bc51583)

```nim
proc deinterleave(cw: openArray[uint8], ver: int, ecl: QrEcLevel): seq[uint8] {.raises: [QrError].}
```

```text
Undoes the column-wise interleaving of data and parity across RS
blocks (shorter blocks first), corrects each block with Reed-Solomon
and returns the concatenated data codewords.
```

## proc runeFromSjis

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L806) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-5fad42786ca8)

```nim
proc runeFromSjis(sj: int): Rune
```

## proc parseSegments

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L815) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-026014ee373c)

```nim
proc parseSegments(data: openArray[uint8], ver: int, res: var QrDecodeResult) {.raises: [QrError, ValueError].}
```

```text
Walks the segment headers and payloads of the corrected data region.
```

## proc decodeQrMatrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L940) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-d967c44f08c9)

```nim
proc decodeQrMatrix(m: QrMatrix): QrDecodeResult
```

```text
Decodes a clean module grid produced by `encodeQr*`, `sampleSymbol`
or any external binarizer.
```

## proc locateGrid

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L973) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-560fa096f4c3)

```nim
proc locateGrid(img: GrayImage): QrDecodeResult
```

```text
Locates the three finder patterns inside a grayscale image, fits an
affine map from the finder centres and samples the module grid.
Candidate triangles are trialled against the decoder itself, so a
spurious detection never wins over a symbol that actually decodes.
```

## proc decodeQrImage

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model2.nim#L1066) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-8d4afff6d2e7.html#s-7df00be3d989)

```nim
proc decodeQrImage(img: GrayImage): QrDecodeResult
```

```text
Locates and decodes a Model 2 symbol inside a grayscale image.
Handles rotation and uniform scale through the affine finder fit;
strong perspective distortion is not compensated.
```
