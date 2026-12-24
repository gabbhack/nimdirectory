# arraymancer/tensor/private/p\_checks — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func check\_nested\_elements

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L24) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-114ad11f9784)

```nim
func check_nested_elements(shape: Metadata, len: int) {.inline.}
```

```text
Compare the detected shape from flatten with the real length of the data
Input:
  -- A shape (sequence of int)
  -- A length (int)
```

## func check\_index

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L32) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-6b6e0247596f)

```nim
func check_index(t: Tensor, idx: varargs[int]) {.inline.}
```

## func check\_contiguous\_index

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L48) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-3f8941c2e456)

```nim
func check_contiguous_index(t: Tensor, idx: int) {.inline.}
```

## func check\_elementwise

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L55) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-0c088bd26f66)

```nim
func check_elementwise[T,U](a:Tensor[T], b:Tensor[U])  {.inline.}
```

```text
Check if element-wise operations can be applied to 2 Tensors
```

## func check\_size

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L61) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-8291dc8197b3)

```nim
func check_size[T,U](a:Tensor[T], b:Tensor[U])  {.inline.}
```

```text
Check if the total number of elements match
```

## func check\_steps

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L70) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-09e8a8ecc80d)

```nim
func check_steps(a,b, step:int) {.inline.}
```

```text
Though it might be convenient to automatically step in the correct direction like in Python
I choose not to do it as this might introduce the typical silent bugs typechecking/Nim is helping avoid.
```

## func check\_start\_end

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L87) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-9b1faaca7c92)

```nim
func check_start_end(a, b: int, dim_size: int) {.inline.}
```

## func check\_shape

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L96) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-7128520e6d71)

```nim
func check_shape(a: Tensor; b: Tensor|openArray; relaxed_rank1_check: static[bool] = false) {.inline.}
```

```text
Compare shape
```

## func check\_reshape

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L120) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-12f629050561)

```nim
func check_reshape(t: AnyTensor, new_shape: Metadata) {.inline.}
```

## func check\_reshape

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L128) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-a0492ab1b467)

```nim
func check_reshape(t: AnyTensor, new_shape:varargs[int]) {.inline.}
```

## func check\_concat

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L137) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-3a738ce6555d)

```nim
func check_concat(t1, t2: Tensor, axis: int) {.inline.}
```

## func check\_squeezeAxis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L144) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-7d02ed7c02bc)

```nim
func check_squeezeAxis(t: AnyTensor, axis: int) {.inline.}
```

## func check\_unsqueezeAxis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L148) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-dfeea0ffabbb)

```nim
func check_unsqueezeAxis(t: AnyTensor, axis: int) {.inline.}
```

## func check\_dot\_prod

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L152) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-0983f2f47f43)

```nim
func check_dot_prod(a, b:AnyTensor) {.inline.}
```

## func check\_matmat

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L156) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-1ec4b950dcbe)

```nim
func check_matmat(a, b: AnyTensor) {.inline.}
```

## func check\_matvec

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L166) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-e844408bbdaa)

```nim
func check_matvec(a, b: AnyTensor) {.inline.}
```

## func check\_axis\_index

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/private/p_checks.nim#L176) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.html#s-99f71e673e2c)

```nim
func check_axis_index(t: AnyTensor, axis, index, len: Natural) {.inline.}
```
