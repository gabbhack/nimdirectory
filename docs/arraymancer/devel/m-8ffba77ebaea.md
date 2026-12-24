# arraymancer/tensor/private/p\_shapeshifting — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc contiguousImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L23) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-f0311a45d810)

```nim
proc contiguousImpl[T](t: Tensor[T], layout: OrderType, result: var Tensor[T])
```

## proc reshape\_no\_copy

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L33) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-41a5a4871776)

```nim
proc reshape_no_copy(t: AnyTensor, new_shape: varargs[int]|Metadata|seq[int], result: var AnyTensor, layout: OrderType) {.noSideEffect.}
```

## proc reshape\_with\_copy

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L38) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-b54524c92ac9)

```nim
proc reshape_with_copy[T](t: Tensor[T], new_shape: varargs[int]|Metadata|seq[int], result: var Tensor[T])
```

## proc infer\_shape

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L43) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-8f6e253f732b)

```nim
proc infer_shape(t: Tensor, new_shape: varargs[int]): seq[int] {.noinit.}
```

```text
Replace the single -1 value on `new_shape` with the value that
makes the size the same as that of the input tensor
```

## proc reshapeImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L62) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-925865ca1fd5)

```nim
proc reshapeImpl(t: AnyTensor, new_shape: varargs[int]|Metadata|seq[int], result: var AnyTensor, infer: static bool)
```

## proc broadcastImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L76) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-96a1d4d5c578)

```nim
proc broadcastImpl(t: var AnyTensor, shape: varargs[int]|Metadata) {.noSideEffect.}
```

## proc broadcast2Impl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L96) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-d5a5b2e821fa)

```nim
proc broadcast2Impl[T](a, b: AnyTensor[T], result: var tuple[a, b: AnyTensor[T]]) {.noSideEffect.}
```

## proc exch\_dim

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L137) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-680eb05e5e17)

```nim
proc exch_dim[T](t: Tensor[T], dim1, dim2: int): Tensor[T] {.noinit,noSideEffect.}
```

## proc permuteImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L145) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-c0fa96073904)

```nim
proc permuteImpl[T](result: var Tensor[T], dims: varargs[int]) {.noSideEffect.}
```

## proc squeezeImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L157) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-a19b0c1a4800)

```nim
proc squeezeImpl(t: var AnyTensor) {.noSideEffect.}
```

## proc squeezeImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L171) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-4e519c9715db)

```nim
proc squeezeImpl(t: var AnyTensor, axis: int) {.noSideEffect.}
```

## proc unsqueezeImpl

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/tensor/private/p_shapeshifting.nim#L179) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-8ffba77ebaea.html#s-32c4143ed15c)

```nim
proc unsqueezeImpl(t: var AnyTensor, axis: int) {.noSideEffect.}
```
