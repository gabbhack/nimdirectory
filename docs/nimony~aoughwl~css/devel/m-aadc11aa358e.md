# css/selectors — nimony\~aoughwl\~css devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/index.md) · [Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SimpleKind

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L36) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-f06d9ee41ba3)

```nim
type SimpleKind = enum
```

## type AttrOp

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-c7b215aa5309)

```nim
type AttrOp = enum
```

## type Combinator

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L49) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-028e312bb102)

```nim
type Combinator = enum
```

## type Simple

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-04656e88e0b5)

```nim
type Simple = object
  kind*: SimpleKind
  name*: string
  hasNs*: bool
  ns*: string
  op*: AttrOp
  value*: string
  caseFlag*: char
  hasArg*: bool
  arg*: string
  a*, b*: int
  sub*: seq[Complex]
```

## type Compound

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L67) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-564413808a95)

```nim
type Compound = object
  simples*: seq[Simple]
```

## type Complex

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L70) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-540fc483d3d2)

```nim
type Complex = object
  lead*: Combinator
  compounds*: seq[Compound]
  combs*: seq[Combinator]
```

## type SelectorList

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L76) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-d64e2486b8b5)

```nim
type SelectorList = seq[Complex]
```

## proc parseSelector

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L798) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-edfe9d0a131b)

```nim
proc parseSelector(sel: string, relative = false):
```

## proc validateSelector

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L814) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-84e4ad469e93)

```nim
proc validateSelector(sel: string): tuple[valid: bool, error: string]
```

```text
Validate a CSS selector (or selector list). Returns (valid, human error).
```

## proc validateNestedSelector

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L819) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-a457f5af6c11)

```nim
proc validateNestedSelector(sel: string): tuple[valid: bool, error: string]
```

```text
Validate the selector of a NESTED style rule (CSS Nesting): each item may
start with a combinator (`> .x`, `+ li`) and may use `&` anywhere.
```

## proc selectorValid

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L825) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-60e1ed0787a1)

```nim
proc selectorValid(sel: string): bool
```

## proc renderList

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L862) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-421c350eac4f)

```nim
proc renderList(list: SelectorList): string
```

## proc renderComplex

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L921) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-0caa9e99b854)

```nim
proc renderComplex(c: Complex): string
```

## proc renderList

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L939) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-59f47614024a)

```nim
proc renderList(list: SelectorList): string
```

## proc normalizeSelector

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/selectors.nim#L947) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-aadc11aa358e.html#s-2977502f5808)

```nim
proc normalizeSelector(sel: string): string
```

```text
The canonical spelling of a valid selector (whitespace normalised,
escapes resolved and re-escaped minimally, attribute values quoted);
`""` if the selector is invalid.
```
