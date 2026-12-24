# arraymancer/tensor/shapeshifting\_cuda — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc transpose

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L24) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-162553748761)

```nim
proc transpose(t: CudaTensor): CudaTensor {.noSideEffect.}
```

```text
Transpose a Tensor.

For N-d Tensor with shape (0, 1, 2 ... n-1) the resulting tensor will have shape (n-1, ... 2, 1, 0)
```

## proc asContiguous

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L36) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-8f6fc9dac4d6)

```nim
proc asContiguous[T: SomeFloat](t: CudaTensor[T], layout: OrderType = colMajor, force: bool = false):
```

## proc reshape

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L57) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-8613902c531b)

```nim
proc reshape(t: CudaTensor, new_shape: varargs[int]): CudaTensor
```

```text
Reshape a CudaTensor without copy.

⚠ Reshaping without copy is only possible on contiguous rowMajor Tensors
```

## proc broadcast

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L65) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-960e0ae370a8)

```nim
proc broadcast(t: CudaTensor, shape: varargs[int]): CudaTensor {.noSideEffect.}
```

```text
Explicitly broadcast a CudaTensor to the specified shape.
The returned broadcasted CudaTensor share the underlying data with the input.

Dimension(s) of size 1 can be expanded to arbitrary size by replicating
values along that dimension.

Warning ⚠:
  This is a no-copy operation, data is shared with the input.
  This proc does not guarantee that a ``let`` value is immutable.
  A broadcasted tensor should not be modified and only used for computation.
```

## proc broadcast

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L79) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-fb6b03938bf1)

```nim
proc broadcast(t: CudaTensor, shape: Metadata): CudaTensor {.noSideEffect.}
```

```text
Explicitly broadcast a CudaTensor to the specified shape.
The returned broadcasted CudaTensor share the underlying data with the input.

Dimension(s) of size 1 can be expanded to arbitrary size by replicating
values along that dimension.

Warning ⚠:
  This is a no-copy operation, data is shared with the input.
  This proc does not guarantee that a ``let`` value is immutable.
  A broadcasted tensor should not be modified and only used for computation.
```

## proc broadcast2

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L93) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-a844f18f1fc2)

```nim
proc broadcast2[T](a, b: CudaTensor[T]): tuple[a, b: CudaTensor[T]] {.noSideEffect.}
```

```text
Broadcast 2 tensors so they have compatible shapes for element-wise computations.

Tensors in the tuple can be accessed with output.a and output.b

The returned broadcasted Tensors share the underlying data with the input.

Dimension(s) of size 1 can be expanded to arbitrary size by replicating
values along that dimension.

Warning ⚠:
  This is a no-copy operation, data is shared with the input.
  This proc does not guarantee that a ``let`` value is immutable.
  A broadcasted tensor should not be modified and only used for computation.
```

## proc squeeze

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L113) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-d12ec2762f76)

```nim
proc squeeze(t: CudaTensor, axis: int): CudaTensor {.noSideEffect.}
```

```text
Collapse the given axis, if the dimension is not 1; it does nothing
Input:
  - a CudaTensor
  - an axis (dimension)
Returns:
  - a CudaTensor with singleton dimensions collapsed
Warning ⚠:
  This is a no-copy operation, data is shared with the input.
  This proc does not guarantee that a ``let`` value is immutable.
```

## proc unsqueeze

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/shapeshifting_cuda.nim#L126) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-a9c1ec083c8e.html#s-b783a991f961)

```nim
proc unsqueeze(t: CudaTensor, axis: int): CudaTensor {.noSideEffect.}
```

```text
Insert a new axis just before the given axis, increasing the CudaTensor
dimension (rank) by 1
  - a tensor with that new axis
Warning ⚠:
  This is a no-copy operation, data is shared with the input.
  This proc does not guarantee that a ``let`` value is immutable.
```
