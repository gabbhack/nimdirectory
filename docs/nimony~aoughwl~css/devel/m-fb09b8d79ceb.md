# css/typed — nimony\~aoughwl\~css devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/index.md) · [Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LengthKind

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-b2785413bcb1)

```nim
type LengthKind = enum
```

## type CssLength

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-cb57008a3bd9)

```nim
type CssLength = object
  kind*: LengthKind
  n*: float
  raw*: string
```

## proc parseLength

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-bce3258b4fee)

```nim
proc parseLength(value: string): CssLength
```

```text
Parse one already-computed value string into a typed length.
```

## proc getLength

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L132) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-aed6e2dd65f7)

```nim
proc getLength(cs: ComputedStyle, prop: string): CssLength
```

```text
Typed length for `prop` (its computed value parsed into kind + magnitude).
```

## proc getColor

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L136) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-25ffc293ba07)

```nim
proc getColor(cs: ComputedStyle, prop: string): tuple[ok: bool, color: Color]
```

```text
Typed colour for `prop`, reusing color.nim's parser. ok=false if the
computed value is not a colour.
```

## proc getKeyword

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L141) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-bbe8b29b198d)

```nim
proc getKeyword(cs: ComputedStyle, prop: string): string
```

```text
The computed value as a trimmed, lower-cased keyword.
```

## proc getNumber

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L145) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-98bb5b8e8993)

```nim
proc getNumber(cs: ComputedStyle, prop: string): tuple[ok: bool, n: float]
```

```text
The computed value parsed as a unitless number. ok=false if it is not one.
```

## proc getInt

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L155) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-bf040360f252)

```nim
proc getInt(cs: ComputedStyle, prop: string): tuple[ok: bool, n: int]
```

```text
The computed value parsed as an integer (number rounded to nearest).
```

## proc isResolved

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L164) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-a0dea8adfacf)

```nim
proc isResolved(l: CssLength): bool
```

```text
A concrete px value (what a layout box can use directly).
```

## proc px

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/typed.nim#L168) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-fb09b8d79ceb.html#s-db268a2281b7)

```nim
proc px(l: CssLength, default = 0.0): float
```

```text
The px value, or `default` for anything that is not an absolute length.
```
