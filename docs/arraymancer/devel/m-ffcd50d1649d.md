# arraymancer/nn\_primitives/backend/cudnn — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/backend/cudnn.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## let cudnnHandle0

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/backend/cudnn.nim#L34) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-ffcd50d1649d.html#s-62b794c23474)

```nim
let cudnnHandle0 = initCudnnHandle()
```

## template asCudnnType

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/backend/cudnn.nim#L39) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-ffcd50d1649d.html#s-0144b64fb66c)

```nim
template asCudnnType[T: SomeFloat](typ: typedesc[T]): cudnnDataType_t
```

## proc newCudnn4DTensorDesc

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/nn_primitives/backend/cudnn.nim#L59) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-ffcd50d1649d.html#s-6c097c999793)

```nim
proc newCudnn4DTensorDesc[T: SomeFloat](t: CudaTensor[T]): cudnnTensorDescriptor_t {.inline, noinit.}
```
