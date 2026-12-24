# openparser/colors/manipulate — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc lighten

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L10) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-3c1a80ad901e)

```nim
proc lighten(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc darken

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L17) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-942bcf606d46)

```nim
proc darken(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc saturate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L24) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-694f6dc81d34)

```nim
proc saturate(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc desaturate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L31) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-655d4924619e)

```nim
proc desaturate(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc greyscale

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L38) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-c4852145fe66)

```nim
proc greyscale(c: Color): Color {.discardable.}
```

## proc spin

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L41) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-1f404c251d08)

```nim
proc spin(c: Color, amount: float): Color {.discardable.}
```

## proc brighten

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L48) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-3946b9fa8c4c)

```nim
proc brighten(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc mix

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L53) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-1224705c8af6)

```nim
proc mix(a, b: Color, weight: float = 50.0): Color {.discardable.}
```

## proc tint

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L58) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-76cd163e875b)

```nim
proc tint(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc shade

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L62) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-96e21f8905d8)

```nim
proc shade(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc setAlpha

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L66) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-dea661d7e799)

```nim
proc setAlpha(c: Color, a: float): Color {.discardable.}
```

## proc fadeIn

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L69) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-da8910fc022c)

```nim
proc fadeIn(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc fadeOut

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L72) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-76c02e0df61f)

```nim
proc fadeOut(c: Color, amount: float = 10.0): Color {.discardable.}
```

## proc complement

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L75) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-f868c0785a44)

```nim
proc complement(c: Color): Color {.discardable.}
```

## proc mixCMYK

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L78) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-e0f0460d865e)

```nim
proc mixCMYK(a, b: Color, weight: float = 50.0): Color {.discardable.}
```

```text
Mix two colors via CMYK interpolation (chroma compat).
When weight == 50, simple average; otherwise lerp in CMYK space.
```

## proc almostEqual

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/manipulate.nim#L93) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-05caf5a49fe6.html#s-f3c28bdd3f69)

```nim
proc almostEqual(a, b: Color, eps: float = 0.01): bool
```

```text
Chroma compat: true if r,g,b within eps (ignores alpha, like chroma).
```
