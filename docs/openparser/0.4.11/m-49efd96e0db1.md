# openparser/qr/model1 — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc model1Size

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L37) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-c95b2dcb248a)

```nim
proc model1Size(ver: int): int {.inline.}
```

## proc model1TotalCw

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L39) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-2245f74d3928)

```nim
proc model1TotalCw(ver: int): int
```

```text
Total codeword capacity; identical across levels for one version.
```

## proc model1DataCw

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L44) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-b39c9e7eba7b)

```nim
proc model1DataCw(ver: int, ec: QrEcLevel): int
```

## proc model1EcCw

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L48) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-1083df6a0b21)

```nim
proc model1EcCw(ver: int, ec: QrEcLevel): int {.inline.}
```

## proc model1LayoutOk

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L54) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-3984b14f5bfc)

```nim
proc model1LayoutOk(ver: int, ec: QrEcLevel): bool
```

```text
True when the published block layout is consistent with the physical
codeword capacity of the grid. A handful of high version and level
combinations in the surviving references are not, and are refused.
```

## proc countCodewordBlocks

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L119) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-c6c4e7419cc7)

```nim
proc countCodewordBlocks(ver: int): int
```

## proc encodeModel1Matrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L200) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-43d5440a6551)

```nim
proc encodeModel1Matrix(segments: seq[QrSegment], ver: int, ec: QrEcLevel, mask = -1): QrMatrix {.raises: [QrError].}
```

```text
Renders a Model 1 symbol from explicit segments.
```

## proc encodeModel1

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L339) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-38a6de170bf6)

```nim
proc encodeModel1(text: string, ec = ecMedium, version = 0, mask = -1): QrMatrix {.raises: [QrError, ValueError].}
```

```text
Encodes `text` as a Model 1 symbol; version 0 picks the smallest
fitting size.
```

## proc extractModel1Codewords

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L410) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-f70e81693383)

```nim
proc extractModel1Codewords(m: QrMatrix, mask: int): seq[uint8]
```

```text
Walks every codeword block applying the inverse mask. The corner
block's upper four modules carry only the first byte's low nibble;
the lower half belongs to the edge bar and reads as zero.
```

## proc decodeModel1Matrix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/qr/model1.nim#L431) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-49efd96e0db1.html#s-96d34aa34b2b)

```nim
proc decodeModel1Matrix(m: QrMatrix): QrDecodeResult
```

```text
Decodes a Model 1 symbol grid of side 21 to 73 (step 4).
```
