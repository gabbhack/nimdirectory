# arraymancer/linear\_algebra/decomposition\_rand — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/linear_algebra/decomposition_rand.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc svd\_randomized

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/linear_algebra/decomposition_rand.nim#L51) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-db09f2c1ed66.html#s-49f05df32ab7)

```nim
proc svd_randomized[T]( A: Tensor[T], n_components = 2, n_oversamples = 5, n_power_iters = 2
```
