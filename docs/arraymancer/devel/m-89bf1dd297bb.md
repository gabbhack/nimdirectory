# arraymancer/nn\_primitives/nnp\_attention — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/nnp_attention.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc causal\_mask

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/nnp_attention.nim#L19) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-89bf1dd297bb.html#s-6b9cb9608d19)

```nim
proc causal_mask[T: SomeFloat]( n_query, n_key: int, offset: int, mask_val: T = -1e9.T
```

## proc causal\_mask

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/nnp_attention.nim#L31) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-89bf1dd297bb.html#s-10b2caf5ee7f)

```nim
proc causal_mask[T: SomeFloat](n: int, mask_val: T = -1e9.T): Tensor[T]
```

```text
Square causal mask where query `i` may attend keys `j <= i`.
```

## proc scaled\_dot\_product\_attention

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/nnp_attention.nim#L35) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-89bf1dd297bb.html#s-361a3dce4752)

```nim
proc scaled_dot_product_attention[T: SomeFloat]( query, key, value: Tensor[T], scale: T = 0.T, mask: Tensor[T] = default(Tensor[T]), bias: Tensor[T] = default(Tensor[T])
```
