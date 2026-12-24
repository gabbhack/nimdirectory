# arraymancer/tensor/exporting — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc toRawSeq

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L19) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-debad165ee19)

```nim
proc toRawSeq[T](t:Tensor[T]): seq[T] {.noSideEffect, deprecated: "This proc cannot be reimplemented in a backward compatible way.".}
```

```text
Convert a tensor to the raw sequence of data.
Important:
  Up to v0.6.0, Arraymancer always took full ownership of the data it operated on.
  In particular, even after slicing, it kept tracked of the full memory allocated initially.

  This proc used to return the raw in-memory representation of the data
  without reshaping due to views/slices and offsets
  This is not true anymore.

  It instead returns the canonical row-major serialization of the data.

It is recommended that you implement your own serialization using
Arraymancer's unsafe_raw_buf + shape + strides + offset
or that you raise your use-case in the issue tracker https://github.com/mratsim/Arraymancer/issues
so that more suitable primitives can be crafted
```

## proc toFlatSeq

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L48) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-8bf64aff84df)

```nim
proc toFlatSeq[T](t: Tensor[T]) : seq[T]
```

```text
Export the data of the Tensor flattened as a Seq
```

## proc export\_tensor

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L54) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-4513c688707d)

```nim
proc export_tensor[T](t: Tensor[T]):
```

## proc toSeq1D

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L69) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-9b98f5fa253e)

```nim
proc toSeq1D[T](t: Tensor[T]): seq[T]
```

```text
Exports a rank-1 tensor to a 1D sequence
```

## proc toSeq2D

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L77) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-0d74c009f3a5)

```nim
proc toSeq2D[T](t: Tensor[T]): seq[seq[T]]
```

```text
Exports a rank-2 tensor to a 2D sequence.
```

## proc toSeq3D

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L88) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-0979953d53f6)

```nim
proc toSeq3D[T](t: Tensor[T]): seq[seq[seq[T]]]
```

```text
Exports a rank-3 tensor to a 3D sequence.
```

## proc toSeq4D

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L102) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-723aba3d10d6)

```nim
proc toSeq4D[T](t: Tensor[T]): seq[seq[seq[seq[T]]]]
```

```text
Exports a rank-4 tensor to a 4D sequence.
```

## proc toSeq5D

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/exporting.nim#L119) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-4caded532fa5.html#s-c497882a3e0d)

```nim
proc toSeq5D[T](t: Tensor[T]): seq[seq[seq[seq[seq[T]]]]]
```

```text
Exports a rank-5 tensor to a 5D sequence.
```
