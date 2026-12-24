# arraymancer/tensor/syntactic\_sugar — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/syntactic_sugar.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template at

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/syntactic_sugar.nim#L18) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c713cbbd9ffb.html#s-e7d1e1606550)

```nim
template at[T](t: Tensor[T], args: varargs[untyped]): untyped
```

```text
Slice a Tensor and collapse singleton dimension.

Input:
  - a Tensor
  - and:
    - specific coordinates (``varargs[int]``)
    - or a slice (cf. tutorial)
Returns:
  - a value or a view of the Tensor corresponding to the slice
    Singleton dimension are collapsed
Usage:
  See the ``[]`` macro
```

## template at\_mut

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/syntactic_sugar.nim#L33) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c713cbbd9ffb.html#s-d6c50bc2a910)

```nim
template at_mut[T](t: var Tensor[T], args: varargs[untyped]): untyped
```

```text
Slice a Tensor, collapse singleton dimension, returning a mutable slice of the input

This can be useful, for example, when assigning a value into a chain
of slice operations which are usually considered immutable even if
the original tensor is mutable. For example, this lets you do:

.. code:: nim
  var x = arange(12).reshape([4, 3])
  let condition = [[true, false, true], [true, false, true]].toTensor
  # The code `x[1..2, _][condition] = 1000` would fail with
  # a `a slice of an immutable tensor cannot be assigned to` error
  # Instead, using `at_mut` allows assignment to the slice
  x.at_mut(1..2, _)[condition] = 1000

Input:
  - a Tensor
  - and:
    - specific coordinates (``varargs[int]``)
    - or a slice (cf. tutorial)
Returns:
  - a mutable value or view of the Tensor corresponding to the slice
    Singleton dimension are collapsed
```
