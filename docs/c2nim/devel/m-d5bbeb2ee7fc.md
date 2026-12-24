# testsuite/results/matrix — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type wxTransformMatrix

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L34) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-19b7ec40ca29)

```nim
type wxTransformMatrix {.importcpp: "wxTransformMatrix", header: "wxmatrix.h", bycopy.} = object of wxObject[string, string[ubyte]]
```

## proc constructwxTransformMatrix

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L40) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-5a0312c25b93)

```nim
proc constructwxTransformMatrix(): wxTransformMatrix {.constructor, importcpp: "wxTransformMatrix(@)", header: "wxmatrix.h".}
```

## proc constructwxTransformMatrix

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L42) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-18dc8df9c437)

```nim
proc constructwxTransformMatrix(mat: wxTransformMatrix): wxTransformMatrix {.
```

## proc destroywxTransformMatrix

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L44) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-6dd829f93818)

```nim
proc destroywxTransformMatrix(this: var wxTransformMatrix) {.
```

## proc GetValue

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L46) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-2dcc9100b652)

```nim
proc GetValue(this: wxTransformMatrix; col: cint; row: cint): cdouble {.
```

## proc SetValue

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L48) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-d6d884b3c75b)

```nim
proc SetValue(this: var wxTransformMatrix; col: cint; row: cint; value: cdouble) {.
```

## proc ==

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L50) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-3cc7acfe146d)

```nim
proc `==`(this: wxTransformMatrix; mat: wxTransformMatrix): bool {.
```

## proc \*=

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L52) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-e015300923d2)

```nim
proc `*=`(this: var wxTransformMatrix; t: cdouble) {.importcpp: "(# *= #)", header: "wxmatrix.h".}
```

## proc /=

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L54) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-b70c736384a6)

```nim
proc `/=`(this: var wxTransformMatrix; t: cdouble) {.importcpp: "(# /= #)", header: "wxmatrix.h".}
```

## proc +=

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L56) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-433028752452)

```nim
proc `+=`(this: var wxTransformMatrix; m: wxTransformMatrix) {.
```

## proc -=

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L58) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-dfe9898d6de7)

```nim
proc `-=`(this: var wxTransformMatrix; m: wxTransformMatrix) {.
```

## proc \*=

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L60) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-f16a634ca8dd)

```nim
proc `*=`(this: var wxTransformMatrix; m: wxTransformMatrix) {.
```

## proc \*

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L62) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-07119ee69a54)

```nim
proc `*`(this: wxTransformMatrix; t: cdouble): wxTransformMatrix {.
```

## proc /

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L64) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-766424a15792)

```nim
proc `/`(this: wxTransformMatrix; t: cdouble): wxTransformMatrix {.
```

## proc +

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L66) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-9ce9ac1f18c9)

```nim
proc `+`(this: wxTransformMatrix; m: wxTransformMatrix): wxTransformMatrix {.
```

## proc -

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L68) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-cda4ea4df4a9)

```nim
proc `-`(this: wxTransformMatrix; m: wxTransformMatrix): wxTransformMatrix {.
```

## proc \*

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L70) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-d95ebd418d8e)

```nim
proc `*`(this: wxTransformMatrix; m: wxTransformMatrix): wxTransformMatrix {.
```

## proc -

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L72) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-a9af129469b3)

```nim
proc `-`(this: wxTransformMatrix): wxTransformMatrix {.noSideEffect, importcpp: "(- #)", header: "wxmatrix.h".}
```

## proc ()

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L74) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-c27a963a31a0)

```nim
proc `()`(this: var wxTransformMatrix; col: cint; row: cint): var cdouble {.
```

## proc ()

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L76) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-91a92bcb11be)

```nim
proc `()`(this: wxTransformMatrix; col: cint; row: cint): cdouble {.
```

## proc Invert

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L78) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-5f08e5cc89bc)

```nim
proc Invert(this: var wxTransformMatrix): bool {.importcpp: "Invert", header: "wxmatrix.h".}
```

## proc Identity

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L80) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-639fd3adad88)

```nim
proc Identity(this: var wxTransformMatrix): bool {.importcpp: "Identity", header: "wxmatrix.h".}
```

## proc IsIdentity

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L82) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-c7d76c1ee272)

```nim
proc IsIdentity(this: wxTransformMatrix): bool {.inline, noSideEffect.}
```

## proc IsIdentity1

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L85) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-8a25757807fc)

```nim
proc IsIdentity1(this: wxTransformMatrix): bool {.inline, noSideEffect, importcpp: "IsIdentity1", header: "wxmatrix.h".}
```

## proc Scale

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L87) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-592faf2e948f)

```nim
proc Scale(this: var wxTransformMatrix; scale: cdouble): bool {.
```

## proc Scale

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L89) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-85c0bc5a05e2)

```nim
proc Scale(this: var wxTransformMatrix; xs: cdouble; ys: cdouble; xc: cdouble; yc: cdouble): var wxTransformMatrix {.importcpp: "Scale", header: "wxmatrix.h".}
```

## proc Mirror

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L92) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-a6936b3530f9)

```nim
proc Mirror(this: var wxTransformMatrix; x: bool = true; y: bool = false): var wxTransformMatrix[
```

## proc Translate

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L94) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-c5a43137319b)

```nim
proc Translate(this: var wxTransformMatrix; x: cdouble; y: cdouble): bool {.
```

## proc Rotate

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L96) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-0189c5cadacf)

```nim
proc Rotate(this: var wxTransformMatrix; angle: cdouble): bool {.
```

## proc Rotate

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L98) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-77e948aae223)

```nim
proc Rotate(this: var wxTransformMatrix; r: cdouble; x: cdouble; y: cdouble): var wxTransformMatrix {.
```

## proc TransformX

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L100) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-35e9bb17ae59)

```nim
proc TransformX(this: wxTransformMatrix; x: cdouble): cdouble {.inline, noSideEffect, importcpp: "TransformX", header: "wxmatrix.h".}
```

## proc TransformY

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L102) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-b5082f5f68ac)

```nim
proc TransformY(this: wxTransformMatrix; y: cdouble): cdouble {.inline, noSideEffect, importcpp: "TransformY", header: "wxmatrix.h".}
```

## proc TransformPoint

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L104) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-aad6a5785269)

```nim
proc TransformPoint(this: wxTransformMatrix; x: cdouble; y: cdouble; tx: var cdouble; ty: var cdouble): bool {.noSideEffect, importcpp: "TransformPoint", header: "wxmatrix.h".}
```

## proc InverseTransformPoint

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L107) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-82d5f7db4e1f)

```nim
proc InverseTransformPoint(this: wxTransformMatrix; x: cdouble; y: cdouble; tx: var cdouble; ty: var cdouble): bool {.
```

## proc Get\_scaleX

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L110) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-5626edc5fb3b)

```nim
proc Get_scaleX(this: var wxTransformMatrix): cdouble {.
```

## proc Get\_scaleY

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L112) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-1118bfc22547)

```nim
proc Get_scaleY(this: var wxTransformMatrix): cdouble {.
```

## proc GetRotation

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L114) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-ba5a5fca5c8a)

```nim
proc GetRotation(this: var wxTransformMatrix): cdouble {.
```

## proc SetRotation

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L116) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-cf33f77933cc)

```nim
proc SetRotation(this: var wxTransformMatrix; rotation: cdouble) {.
```

## proc TransformX

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L130) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-eafc7b772aad)

```nim
proc TransformX(this: wxTransformMatrix; x: cdouble): cdouble {.inline, noSideEffect.}
```

```text
normally like this, but since no rotation is involved (only mirror and scale)
we can do without Y -> m_matrix[1]{0] is -sin(rotation angle) and therefore zero
(x * m_matrix[0][0] + y * m_matrix[1][0] + m_matrix[2][0]))
```

## proc TransformY

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L144) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-1c20ed6c0cf0)

```nim
proc TransformY(this: wxTransformMatrix; y: cdouble): cdouble {.inline, noSideEffect.}
```

```text
normally like this, but since no rotation is involved (only mirror and scale)
we can do without X -> m_matrix[0]{1] is sin(rotation angle) and therefore zero
(x * m_matrix[0][1] + y * m_matrix[1][1] + m_matrix[2][1]))
```

## proc IsIdentity1

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L154) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-467d36a84b7d)

```nim
proc IsIdentity1(this: wxTransformMatrix): bool {.inline, noSideEffect.}
```

## proc wxCalculateDet

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/matrix.nim#L167) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-d5bbeb2ee7fc.html#s-d67141fe10ea)

```nim
proc wxCalculateDet(a11: cdouble; a21: cdouble; a12: cdouble; a22: cdouble): cdouble {.
```
