# nimsimd/hassimd — nimsimd 1.3.2

[Version index](https://nimble.eu.org/docs/nimsimd/1.3.2/index.md) · [Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/hassimd.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## var simdProcs

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/hassimd.nim#L3) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-3bd4f5edbccf.html#s-0aeaace60a9d)

```nim
var simdProcs {.compileTime.}: Table[string, NimNode]
```

## macro simd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/hassimd.nim#L58) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-3bd4f5edbccf.html#s-dc605f5c2a29)

```nim
macro simd(procedure: untyped)
```

## macro hasSimd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/hassimd.nim#L63) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-3bd4f5edbccf.html#s-1506150ebd37)

```nim
macro hasSimd(procedure: untyped)
```
