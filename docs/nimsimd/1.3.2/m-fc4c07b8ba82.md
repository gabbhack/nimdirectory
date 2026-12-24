# nimsimd/popcnt — nimsimd 1.3.2

[Version index](https://nimble.eu.org/docs/nimsimd/1.3.2/index.md) · [Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/popcnt.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func mm\_popcnt\_u32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/popcnt.nim#L5) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-fc4c07b8ba82.html#s-c13a385d0dd9)

```nim
func mm_popcnt_u32(a: uint32): int32 {.importc: "_mm_popcnt_u32".}
```

## func mm\_popcnt\_u64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/popcnt.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-fc4c07b8ba82.html#s-2733c0f64b07)

```nim
func mm_popcnt_u64(a: uint64): int64 {.importc: "_mm_popcnt_u64".}
```

## func popcnt32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/popcnt.nim#L7) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-fc4c07b8ba82.html#s-b3c63256ce99)

```nim
func popcnt32(a: int32): int32 {.importc: "_popcnt32".}
```

## func popcnt64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/popcnt.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-fc4c07b8ba82.html#s-593a73f9ceb6)

```nim
func popcnt64(a: int64): int32 {.importc: "_popcnt64".}
```
