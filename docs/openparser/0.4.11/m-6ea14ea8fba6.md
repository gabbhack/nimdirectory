# openparser/private/mime\_simd — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc findEolScalar

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L30) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-2030061f6007)

```nim
proc findEolScalar(p: ptr char, start, stop: int): int {.inline.}
```

## proc findEqScalar

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L36) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-9098fdadaf9b)

```nim
proc findEqScalar(p: ptr char, start, stop: int): int {.inline.}
```

## proc hasNonAsciiScalar

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L42) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-14f45d38e3c8)

```nim
proc hasNonAsciiScalar(p: ptr char, start, stop: int): bool {.inline.}
```

## proc hasBase64WsScalar

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L48) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-41f0406dd931)

```nim
proc hasBase64WsScalar(p: ptr char, start, stop: int): bool {.inline.}
```

## proc findNonBase64Scalar

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-a2d4d9528e88)

```nim
proc findNonBase64Scalar(p: ptr char, start, stop: int): int {.inline.}
```

```text
First byte outside the base64 alphabet (A-Z a-z 0-9 + / =).
```

## proc findEol

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L315) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-177e1dde0316)

```nim
proc findEol(p: ptr char, start, stop: int): int {.inline.}
```

## proc findEq

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L320) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-76444e77482a)

```nim
proc findEq(p: ptr char, start, stop: int): int {.inline.}
```

## proc hasNonAscii

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L325) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-739a2811cfae)

```nim
proc hasNonAscii(p: ptr char, start, stop: int): bool {.inline.}
```

## proc hasBase64Ws

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L330) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-674fdc480d1a)

```nim
proc hasBase64Ws(p: ptr char, start, stop: int): bool {.inline.}
```

## proc findNonBase64

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/private/mime_simd.nim#L335) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-6ea14ea8fba6.html#s-242c49f7f12d)

```nim
proc findNonBase64(p: ptr char, start, stop: int): int {.inline.}
```
