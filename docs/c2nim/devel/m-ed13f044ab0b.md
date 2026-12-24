# testsuite/results/typeattributes — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type S1Align

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-8c7d1300cda8)

```nim
type S1Align {.bycopy.} = object
```

## type S1Deprecated

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L5) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-6caaa9646c6d)

```nim
type S1Deprecated {.bycopy, deprecated.} = object
  a*: cint
```

## type S2Align

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-fcce58f422b9)

```nim
type S2Align {.bycopy.} = object
```

## type S2Deprecated

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L11) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-d0bcf5e88632)

```nim
type S2Deprecated {.bycopy, deprecated.} = object
  a*: cint
```

## type S3Packed

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L14) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-dfd7137e8c38)

```nim
type S3Packed {.bycopy, packed.} = object
  a*: cint
```

## type S3Align

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L17) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-efe282aede5f)

```nim
type S3Align {.bycopy.} = object
```

## type S3Deprecated

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L20) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-3c8e993cf7d5)

```nim
type S3Deprecated {.bycopy, deprecated.} = object
  a*: cint
```

## type S3Packed

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L23) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-27d0557b6849)

```nim
type S3Packed {.bycopy, packed.} = object
  a*: cint
```

## type deprecated\_int

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L26) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-b0d5ac28847e)

```nim
type deprecated_int {.deprecated.} = cint
```

## type MultiplyAttributes

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L27) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-410439a29346)

```nim
type MultiplyAttributes {.bycopy, deprecated, packed.} = object
```

## type MultiplyAttributesDeclspec

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L30) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-a4cb276bc5bc)

```nim
type MultiplyAttributesDeclspec {.bycopy, deprecated, packed.} = object
```

## type S4

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L33) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-659e5f18a42a)

```nim
type S4 {.bycopy, packed.} = object
```

## type S4decl

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L36) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-5e7ede425689)

```nim
type S4decl {.bycopy.} = object
```

## type A

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L39) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-6ee2d6c09d48)

```nim
type A {.bycopy.} = object
```

## var S5

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L43) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-e45996610849)

```nim
var S5: A
```

## type S6

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L46) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-bb9c6ef54843)

```nim
type S6 {.bycopy, packed.} = object
```

## type S6decl

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L49) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-35b85a53149c)

```nim
type S6decl {.bycopy, packed.} = object
```

## type MyStruct

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/typeattributes.nim#L60) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-ed13f044ab0b.html#s-7642ebcdfb5d)

```nim
type MyStruct {.bycopy.} = object
```
