# arraymancer/linear\_algebra/algebra — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/linear_algebra/algebra.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc pinv

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/linear_algebra/algebra.nim#L8) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-b0d6d2edd461.html#s-48d31b1dc7f3)

```nim
proc pinv[T: SomeFloat](A: Tensor[T], rcond = 1e-15): Tensor[T]
```

```text
Compute the (Moore-Penrose) pseudo-inverse of a matrix.

Calculate the generalized inverse of a matrix using its
singular-value decomposition (SVD) and including all
*large* singular values.

Input:
  - A: the rank-2 tensor to invert
  - rcond: Cutoff ratio for small singular values.
           Singular values less than or equal to
           `rcond * largest_singular_value` are set to zero.
```

## proc pinv

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/linear_algebra/algebra.nim#L29) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-b0d6d2edd461.html#s-f8cd4f742734)

```nim
proc pinv[T: Complex32 | Complex64](A: Tensor[T], rcond = 1e-15): Tensor[T]
```

```text
Compute the (Moore-Penrose) pseudo-inverse of a matrix.

Calculate the generalized inverse of a matrix using its
singular-value decomposition (SVD) and including all
*large* singular values.

Input:
  - A: the rank-2 tensor to invert
  - rcond: Cutoff ratio for small singular values.
           Singular values less than or equal to
           `rcond * largest_singular_value` are set to zero.
```
