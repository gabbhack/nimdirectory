# arraymancer/autograd/gates\_reduce — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/autograd/gates_reduce.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type MeanGate

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/autograd/gates_reduce.nim#L20) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d2bd11d4fdbe.html#s-af632c37f731)

```nim
type MeanGate[TT] {.final.} = ref object of Gate[TT]
```

```text
TODO: generalize to C <- alpha AB + C
```

## proc mean

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/autograd/gates_reduce.nim#L86) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d2bd11d4fdbe.html#s-5b53a6565847)

```nim
proc mean[TT](a: Variable[TT]): Variable[TT]
```

## proc mean

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/autograd/gates_reduce.nim#L96) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d2bd11d4fdbe.html#s-2832356e6f05)

```nim
proc mean[TT](a: Variable[TT], axis: Natural): Variable[TT]
```

## type SumGate

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/autograd/gates_reduce.nim#L106) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d2bd11d4fdbe.html#s-61e876deefba)

```nim
type SumGate[TT]{.final.}= ref object of Gate[TT]
```

```text
TODO: generalize to C <- alpha AB + C
```

## proc sum

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/autograd/gates_reduce.nim#L138) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d2bd11d4fdbe.html#s-1f049e66b57d)

```nim
proc sum[TT](a: Variable[TT]): Variable[TT]
```
