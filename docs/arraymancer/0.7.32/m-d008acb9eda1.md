# arraymancer/tensor/init\_opencl — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/init_opencl.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc opencl

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/init_opencl.nim#L22) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-d008acb9eda1.html#s-d908512e4ea3)

```nim
proc opencl[T:SomeFloat](t: Tensor[T]): ClTensor[T] {.noinit.}
```

```text
Convert a tensor on Cpu to a tensor on an OpenCL device.
```

## proc cpu

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/init_opencl.nim#L43) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-d008acb9eda1.html#s-0ab204b186b5)

```nim
proc cpu[T:SomeFloat](t: ClTensor[T]): Tensor[T] {.noinit.}
```

```text
Convert a tensor on an OpenCL device to a tensor on Cpu.
```

## proc zeros\_like

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/init_opencl.nim#L68) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-d008acb9eda1.html#s-3efe94040a01)

```nim
proc zeros_like[T: SomeFloat](t: ClTensor[T]): ClTensor[T] {.noinit, inline.}
```

```text
Creates a new ClTensor filled with 0 with the same shape as the input
Input:
     - Shape of the CudaTensor
     - Type of its elements
Result:
     - A zero-ed ClTensor of the same shape
```

## proc ones\_like

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/init_opencl.nim#L79) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-d008acb9eda1.html#s-5d32de7c7a8d)

```nim
proc ones_like[T: SomeFloat](t: ClTensor[T]): ClTensor[T] {.noinit, inline.}
```

```text
Creates a new ClTensor filled with 1 with the same shape as the input
and filled with 1
Input:
     - A CudaTensor
Result:
     - A one-ed ClTensor of the same shape
```
