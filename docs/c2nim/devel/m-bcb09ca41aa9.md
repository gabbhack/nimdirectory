# testsuite/results/opencv\_templ\_param — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ParamType\_TvectorMat

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-482f47d6b58a)

```nim
type ParamType_TvectorMat[T: vector[Mat]] {.
```

## type ParamType\_TvectorMatconst\_param\_type

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L6) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-e990d3657c99)

```nim
type ParamType_TvectorMatconst_param_type = vector[Mat]
```

## type ParamType\_TvectorMatmember\_type

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L7) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-1f4a1a354790)

```nim
type ParamType_TvectorMatmember_type = vector[Mat]
```

## type ParamType\_Tcuint

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-76ff84a96672)

```nim
type ParamType_Tcuint[T: cuint] {.importcpp: "ParamType_Tcuint<\'0>", header: "opencv_templ_param.hpp", bycopy.} = object
```

## type ParamType\_Tcuintconst\_param\_type

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L11) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-356113923b3a)

```nim
type ParamType_Tcuintconst_param_type = cuint
```

## type ParamType\_Tcuintmember\_type

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L12) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-be8a563c2168)

```nim
type ParamType_Tcuintmember_type = cuint
```

## type ParamType\_T\_TpUtypevalue\_Tp

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L13) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-84726a95109c)

```nim
type ParamType_T_TpUtypevalue_Tp[T: _Tp; U: `type`[value[_Tp]]] {.
```

## type ParamType\_T\_TpUtypevalue\_Tpconst\_param\_type

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L17) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-e0c857df065a)

```nim
type ParamType_T_TpUtypevalue_Tpconst_param_type = `type`[_Tp]
```

## type ParamType\_T\_TpUtypevalue\_Tpmember\_type

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L18) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-faa1fad571c0)

```nim
type ParamType_T_TpUtypevalue_Tpmember_type = `type`[_Tp]
```

## proc normDecl

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L20) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-56ba5121ea03)

```nim
proc normDecl(a: ptr Tp; b: ptr Tp; n: cint): _AccTp {.importcpp: "normDecl", importcpp: "normDecl(@)", header: "opencv_templ_param.hpp".}
```

## proc normRegular

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L22) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-d9f27c048557)

```nim
proc normRegular(a: ptr Tp; b: ptr Tp; n: cint): _AccTp {.
```

## proc normL2Sqr

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/opencv_templ_param.nim#L24) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-bcb09ca41aa9.html#s-58fce3f79665)

```nim
proc normL2Sqr[_Tp; _AccTp](a: ptr _Tp; b: ptr _Tp; n: cint): _AccTp {.
```
