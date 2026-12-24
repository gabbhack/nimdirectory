# arraymancer/tensor/private/p\_operator\_blas\_l2l3 — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_operator_blas_l2l3.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc blasMV\_y\_eq\_aAx\_p\_by

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_operator_blas_l2l3.nim#L52) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-70f2d4f7cdf1.html#s-93f8c08fa57f)

```nim
proc blasMV_y_eq_aAx_p_by[T: SomeFloat|Complex[float32]|Complex[float64]]( alpha: T, a, x: Tensor[T], beta: T, y: var Tensor[T])
```

## proc fallbackMM\_C\_eq\_aAB\_p\_bC

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_operator_blas_l2l3.nim#L110) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-70f2d4f7cdf1.html#s-d8a77c538085)

```nim
proc fallbackMM_C_eq_aAB_p_bC[T: SomeInteger]( alpha: T, a, b: Tensor[T], beta: T, c: var Tensor[T]) {.inline.}
```

## proc blasMM\_C\_eq\_aAB\_p\_bC

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_operator_blas_l2l3.nim#L141) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-70f2d4f7cdf1.html#s-6fa0c8f698cd)

```nim
proc blasMM_C_eq_aAB_p_bC[T: SomeFloat|Complex[float32]|Complex[float64]]( alpha: T, a, b: Tensor[T], beta: T, c: var Tensor[T])
```
