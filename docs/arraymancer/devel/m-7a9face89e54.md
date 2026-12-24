# arraymancer/nn/layers/layernorm — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LayerNormGate

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L20) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-da022c714043)

```nim
type LayerNormGate[TT] {.final.} = ref object of Gate[TT]
```

## proc layernorm

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L50) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-87f703a15cca)

```nim
proc layernorm[TT]( input, weight: Variable[TT], bias: Variable[TT] = nil, eps: getSubType(TT) = getSubType(TT)(1e-5)
```

## type LayerNorm

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L75) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-be40310aebc7)

```nim
type LayerNorm[T] = object
  weight*: Variable[Tensor[T]]
  bias*: Variable[Tensor[T]]
  eps*: T
```

```text
Layer normalization with a learnable scale and optional bias.
```

## proc init

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L81) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-2137e6d2d341)

```nim
proc init[T]( ctx: Context[Tensor[T]], layerType: typedesc[LayerNorm[T]], normalized_shape: int, bias = false, eps: T = 1e-5.T
```

## proc forward

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L93) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-4a3edc051e68)

```nim
proc forward[T](self: LayerNorm[T], input: Variable[Tensor[T]]): Variable[Tensor[T]]
```

## func outShape

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L96) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-0d9ef259ea94)

```nim
func outShape[T](self: LayerNorm[T]): seq[int]
```

## func inShape

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn/layers/layernorm.nim#L97) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-7a9face89e54.html#s-f05b3de981a7)

```nim
func inShape[T](self: LayerNorm[T]): seq[int]
```
