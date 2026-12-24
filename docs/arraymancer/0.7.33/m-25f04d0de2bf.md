# arraymancer/tensor/accessors — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc atContiguousIndex

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L19) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-2d1fe60970f9)

```nim
proc atContiguousIndex[T](t: Tensor[T], idx: int): T {.noSideEffect,inline.}
```

```text
Return value of tensor at contiguous index
i.e. as treat the tensor as flattened
```

## proc atContiguousIndex

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L27) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-9b1e10613370)

```nim
proc atContiguousIndex[T](t: var Tensor[T], idx: int): var T {.noSideEffect,inline.}
```

```text
Return value of tensor at contiguous index (mutable)
i.e. as treat the tensor as flattened
```

## proc atAxisIndex

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L35) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-55f9281bfa5f)

```nim
proc atAxisIndex[T](t: Tensor[T], axis, idx: int, length = 1): Tensor[T] {.noinit,inline.}
```

```text
Returns a sliced tensor in the given axis index
```

## iterator items

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L45) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-1f9bf9ebd67d)

```nim
iterator items[T](t: Tensor[T]): T {.inline,noSideEffect.}
```

```text
Inline iterator on Tensor values

The iterator will iterate in C order regardingless of the tensor properties (Fortran layout, non-contiguous, slice ...).
So [0, 0, 0] then [0, 0, 1] then ... then [0, 1, 0] ...

Usage:
 .. code:: nim
    for val in t: # items is implicitly called
      val += 42
```

## iterator items

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L57) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-c1182ff283d9)

```nim
iterator items[T](t: Tensor[T], offset, size: int): T {.inline,noSideEffect.}
```

```text
Inline iterator on Tensor values (with offset)
```

## iterator mitems

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L64) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-89087fa12ed1)

```nim
iterator mitems[T](t: var Tensor[T]): var T {.inline,noSideEffect.}
```

```text
Inline iterator on Tensor values (mutable, with offset)

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator mitems

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L72) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-5ca367ff77b7)

```nim
iterator mitems[T](t: var Tensor[T], offset, size: int): var T {.inline,noSideEffect.}
```

```text
Inline iterator on Tensor values (mutable, with offset)

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator enumerate

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L83) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-029e5bb8c49f)

```nim
iterator enumerate[T](t: Tensor[T]): (int, T) {.inline.}
```

```text
Enumerate Tensor values
```

## iterator enumerate

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L87) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-c7215f0e3184)

```nim
iterator enumerate[T](t: Tensor[T], offset, size: int): (int, T) {.inline,noSideEffect.}
```

```text
Enumerate Tensor values (with offset)
```

## iterator menumerate

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L94) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-01751051d41c)

```nim
iterator menumerate[T](t: Tensor[T]): (int, var T) {.inline,noSideEffect.}
```

```text
Enumerate Tensor values (mutable)

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator menumerate

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L102) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-e8037aacea58)

```nim
iterator menumerate[T](t: Tensor[T], offset, size: int): (int, var T) {.inline,noSideEffect.}
```

```text
Enumerate Tensor values (mutable, with offset)

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator pairs

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L113) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-110be19dcd98)

```nim
iterator pairs[T](t: Tensor[T]): (seq[int], T) {.inline,noSideEffect.}
```

```text
Inline iterator on Tensor (coordinates, values)

The iterator will iterate in C order regardingless of the tensor properties (Fortran layout, non-contiguous, slice ...).
So [0, 0, 0] then [0, 0, 1] then ... then [0, 1, 0] ...

It returns a tuple of (coordinates, value) like (@[1,0,1], 1337)

Usage:
 .. code:: nim
    for coord, val in t:
      echo coord
      echo val
 .. code:: nim
    for coordval in t:
      echo coordval[0]
      echo coordval[1]
```

## iterator mpairs

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L132) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-4a9eec472b79)

```nim
iterator mpairs[T](t:var  Tensor[T]): (seq[int], var T) {.inline,noSideEffect.}
```

```text
Inline iterator on Tensor (coordinates, values) (mutable)

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator zip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L140) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-82d80f065188)

```nim
iterator zip[T,U](t1: Tensor[T], t2: Tensor[U]): (T,U) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple.
Note: only tensors of the same shape will be zipped together.
```

## iterator zip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L147) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-85e2357a4302)

```nim
iterator zip[T,U](t1: Tensor[T], t2: Tensor[U], offset, size: int): (T,U) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple. (with offset)
Note: only tensors of the same shape will be zipped together.
```

## iterator zip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L156) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-ed26f369d635)

```nim
iterator zip[T,U,V](t1: Tensor[T], t2: Tensor[U], t3: Tensor[V]): (T,U,V) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple.
Note: only tensors of the same shape will be zipped together.
```

## iterator zip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L164) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-62172d0bc49b)

```nim
iterator zip[T,U,V](t1: Tensor[T], t2: Tensor[U], t3: Tensor[V], offset, size: int): (T,U,V) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple. (with offset)
Note: only tensors of the same shape will be zipped together.
```

## iterator mzip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L174) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-c4c774e2b309)

```nim
iterator mzip[T,U](t1: var Tensor[T], t2: Tensor[U]): (var T, U) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple. (mutable)
Note: only tensors of the same shape will be zipped together.

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator mzip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L185) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-b0f5bbefc781)

```nim
iterator mzip[T,U](t1: var Tensor[T], t2: Tensor[U], offset, size: int): (var T, U) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple. (mutable, with offset)
Note: only tensors of the same shape will be zipped together.

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator mzip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L198) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-8acdb775c82c)

```nim
iterator mzip[T,U,V](t1: var Tensor[T], t2: Tensor[U], t3: Tensor[V]): (var T, U, V) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple. (mutable)
Note: only tensors of the same shape will be zipped together.

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator mzip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L209) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-956f854a4c57)

```nim
iterator mzip[T,U,V](t1: var Tensor[T], t2: Tensor[U], t3: Tensor[V], offset, size: int): (var T, U, V) {.inline,noSideEffect.}
```

```text
Iterates simultaneously on two tensors returning their elements in a tuple. (mutable, with offset)
Note: only tensors of the same shape will be zipped together.

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator enumerateZip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L223) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-5bacae3c095a)

```nim
iterator enumerateZip[T,U](t1: Tensor[T], t2: Tensor[U]): (int,T,U) {.inline,noSideEffect.}
```

```text
Enumerate simultaneously on two tensors returning their elements in a tuple.
Note: only tensors of the same shape will be zipped together.
```

## iterator enumerateZip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L230) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-5b4032d7f3dc)

```nim
iterator enumerateZip[T,U](t1: Tensor[T], t2: Tensor[U], offset, size: int): (int,T,U) {.inline,noSideEffect.}
```

```text
Enumerate simultaneously on two tensors returning their elements in a tuple. (with offset)
Note: only tensors of the same shape will be zipped together.
```

## iterator enumerateZip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L239) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-d228924e5852)

```nim
iterator enumerateZip[T,U,V](t1: Tensor[T], t2: Tensor[U], t3: Tensor[V]): (int,T,U,V) {.inline,noSideEffect.}
```

```text
Enumerate simultaneously on two tensors returning their elements in a tuple.
Note: only tensors of the same shape will be zipped together.
```

## iterator enumerateZip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L247) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-cbd28d368873)

```nim
iterator enumerateZip[T,U,V](t1: Tensor[T], t2: Tensor[U], t3: Tensor[V], offset, size: int): (int,T,U,V) {.inline,noSideEffect.}
```

```text
Enumerate simultaneously on two tensors returning their elements in a tuple. (with offset)
Note: only tensors of the same shape will be zipped together.
```

## iterator menumerateZip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L257) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-1fca13fbb9d1)

```nim
iterator menumerateZip[T,U](t1: var Tensor[T], t2: Tensor[U]): (int, var T,U) {.inline,noSideEffect.}
```

```text
Enumerate simultaneously on two tensors returning their elements in a tuple. (mutable)
Note: only tensors of the same shape will be zipped together.

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator menumerateZip

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L268) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-14ff27f560ed)

```nim
iterator menumerateZip[T,U](t1: var Tensor[T], t2: Tensor[U], offset, size: int): (int, var T,U) {.inline,noSideEffect.}
```

```text
Enumerate simultaneously on two tensors returning their elements in a tuple. (mutable, with offset)
Note: only tensors of the same shape will be zipped together.

Note: due to C++ restrictions and Nim current codegen on mutable iterator,
it is not possible to use this iterator with the C++ backend
or at the same time as Cuda (that uses C++)
```

## iterator axis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L304) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-7af8fafa6ec0)

```nim
iterator axis[T](t: Tensor[T], axis: int): Tensor[T] {.inline.}
```

```text
Inline iterator over an axis.

Returns:
  - A slice along the given axis at each iteration.

Note: The slice dimension is not collapsed by default.
You can use ``squeeze`` to collapse it.

Usage:
 .. code:: nim
    for subtensor in t.axis(1):
      # do stuff
```

## iterator axis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L319) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-7e54d4bd7f53)

```nim
iterator axis[T](t: Tensor[T], axis, offset, size: int): Tensor[T] {.inline.}
```

## iterator zipAxis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L322) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-92d0c6bcf5f5)

```nim
iterator zipAxis[T, U](a: Tensor[T], b: Tensor[U], axis: int): tuple[a: Tensor[T], b: Tensor[U]] {.inline.}
```

```text
Inline iterator over 2 tensors over an axis.

Returns:
  - 2 slices along the given axis at each iteration.

Note: The slice dimension is not collapsed by default.
You can use ``squeeze`` to collapse it.

Usage:
 .. code:: nim
    for subtensor in zipAxis(a, b, 1):
      # do stuff
```

## iterator enumerateAxis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L344) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-c83961945def)

```nim
iterator enumerateAxis[T](t: Tensor[T], axis: int): (int, Tensor[T]) {.inline.}
```

```text
Inline iterator over an axis.

Returns a tuple:
  - The index along the axis
  - A slice along the given axis at each iteration.

Note: The slice dimension is not collapsed by default.
You can use ``squeeze`` to collapse it.

Usage:
 .. code:: nim
    for subtensor in t.axis(1):
      # do stuff
```

## iterator enumerateAxis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors.nim#L360) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.html#s-df8ce72911d0)

```nim
iterator enumerateAxis[T](t: Tensor[T], axis, offset, size: int): (int, Tensor[T]) {.inline.}
```
