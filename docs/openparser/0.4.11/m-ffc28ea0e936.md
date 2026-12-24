# openparser/colors/stringify — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc toHex

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L12) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-8cd9c92b2e82)

```nim
proc toHex(c: Color, allow3Char = false): string
```

## proc toHex8

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L25) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-29cf66d06bb7)

```nim
proc toHex8(c: Color, allow4Char = false): string
```

## proc toRgbString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L49) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-dd7fa1578744)

```nim
proc toRgbString(c: Color): string
```

## proc toHslString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L56) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-29768991ede4)

```nim
proc toHslString(c: Color): string
```

## proc toHsvString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L66) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-9a717b1852c6)

```nim
proc toHsvString(c: Color): string
```

## proc toCmykString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L76) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-086a0e201724)

```nim
proc toCmykString(c: Color): string
```

## proc toLabString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L80) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-31b1a78fe6de)

```nim
proc toLabString(c: Color): string
```

## proc toLchString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L84) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-0a38c8ccd4bc)

```nim
proc toLchString(c: Color): string
```

## proc toOklabString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L88) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-da3df64c9186)

```nim
proc toOklabString(c: Color): string
```

## proc toOklchString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L92) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-8bd7dbb33126)

```nim
proc toOklchString(c: Color): string
```

## proc toString

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L96) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-bfdae115a05b)

```nim
proc toString(c: Color): string
```

## proc toHexAlpha

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L110) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-7ba505a55b3b)

```nim
proc toHexAlpha(c: Color): string
```

```text
Alias for chroma `toHexAlpha` (no '#', uppercase). Returns with '#'
for openparser consistency via toHex8; exposed for drop-in compat.
```

## proc toHtmlHex

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L115) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-66e9e17149b8)

```nim
proc toHtmlHex(c: Color): string
```

```text
Alias for chroma `toHtmlHex` ("#RRGGBB").
```

## proc toHtmlHexTiny

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L119) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-e1cf5e69365b)

```nim
proc toHtmlHexTiny(c: Color): string
```

```text
Alias for chroma `toHtmlHexTiny` ("#RGB").
```

## proc toHtmlRgb

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L123) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-7e540f47ebf4)

```nim
proc toHtmlRgb(c: Color): string
```

## proc toHtmlRgba

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/colors/stringify.nim#L124) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-ffc28ea0e936.html#s-2f67d171822d)

```nim
proc toHtmlRgba(c: Color): string
```
