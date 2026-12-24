# arraymancer/autograd/gates\_shapeshifting\_concat\_split — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/autograd/gates_shapeshifting_concat_split.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc stack

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/autograd/gates_shapeshifting_concat_split.nim#L51) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-6fbe45bc74a4.html#s-151d43bcb049)

```nim
proc stack[TT](variables: varargs[Variable[TT]], axis = 0): Variable[TT]
```

```text
Join a sequence of Variables along a new axis into a new Variable.
All variables must be of the same shape

Input:
  - a variable
  - an axis (dimension)
Returns:
  - a new stacked variable along the new axis
```

## type ChunkSplitGate

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/autograd/gates_shapeshifting_concat_split.nim#L83) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-6fbe45bc74a4.html#s-e41e15daf1f2)

```nim
type ChunkSplitGate[TT] {.final.} = ref object of Gate[TT]
```

## proc chunk

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/autograd/gates_shapeshifting_concat_split.nim#L116) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-6fbe45bc74a4.html#s-12896d0c91fb)

```nim
proc chunk[TT](v: Variable[TT], nb_chunks: Positive, axis: Natural): seq[Variable[TT]]
```

```text
Splits a Variable into n chunks along the specified axis.

In case a tensor cannot be split evenly,
with la == length_axis, n = n_chunks
it returns la mod n subtensors of size `(la div n) + 1`
           the rest of size `la div n`.
So split sizes at most differs by 1

This is consistent with numpy array_split
```
