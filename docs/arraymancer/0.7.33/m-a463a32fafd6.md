# arraymancer/nn\_primitives/backend/cudnn\_conv\_interface — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SizeHW

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L28) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-99ab22baabc0)

```nim
type SizeHW = array[2, int]
```

```text
height
width
```

## type ConvConfig

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L32) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-16aa31c823cf)

```nim
type ConvConfig[N: static[int]] = object
  pad*: array[N, cint]
  strides*: array[N, cint]
  dilation*: array[N, cint]
```

## type ConvAlgoSpace

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L39) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-3f2d7f293fcf)

```nim
type ConvAlgoSpace[T: SomeFloat, Algo] = object
  algo*: Algo
  workspace*: ref[ptr T]
  sizeInBytes*: csize_t
```

## proc newConv2dDesc

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L70) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-7f53eb1cd097)

```nim
proc newConv2dDesc[T: SomeFloat](padding, strides, dilation: SizeHW): cudnnConvolutionDescriptor_t {.noinit, inline.}
```

## proc newCudnnConvKernelDesc

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L77) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-4c12db6f9b0c)

```nim
proc newCudnnConvKernelDesc[T: SomeFloat]( convKernel: CudaTensor[T]): cudnnFilterDescriptor_t {.inline, noinit.}
```

## proc convOutDims

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L95) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-b43de4139d68)

```nim
proc convOutDims(input, kernel: CudaTensor, padding, strides, dilation: SizeHW): Metadata {.inline, noinit.}
```

## proc newConvAlgoSpace

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L135) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-a084369a15d4)

```nim
proc newConvAlgoSpace[T: SomeFloat]( srcTensorDesc: cudnnTensorDescriptor_t, kernelDesc: cudnnFilterDescriptor_t, convDesc: cudnnConvolutionDescriptor_t, dstTensorDesc: cudnnTensorDescriptor_t
```

## proc conv\_bwd\_kernel\_algo\_workspace

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L180) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-38dd8107e3f4)

```nim
proc conv_bwd_kernel_algo_workspace[T: SomeFloat]( srcTensorDesc: cudnnTensorDescriptor_t, gradOutputTensorDesc: cudnnTensorDescriptor_t, gradKernelDesc: cudnnFilterDescriptor_t, convDesc: cudnnConvolutionDescriptor_t
```

## proc conv\_bwd\_data\_algo\_workspace

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn_primitives/backend/cudnn_conv_interface.nim#L225) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.html#s-42a438e4d7a4)

```nim
proc conv_bwd_data_algo_workspace[T: SomeFloat]( srcTensorDesc: cudnnTensorDescriptor_t, gradOutputTensorDesc: cudnnTensorDescriptor_t, kernelDesc: cudnnFilterDescriptor_t, convDesc: cudnnConvolutionDescriptor_t, gradInputTensorDesc: cudnnTensorDescriptor_t
```
