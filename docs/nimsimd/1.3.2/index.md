# nimsimd 1.3.2 API

Reference: [nimsimd](https://nimble.eu.org/docs/nimsimd/1.3.2/) · source · 1237 indexed declarations

Commit: 3f6b2668ffb0867d0bf786a658b817763e611350 · Compiler: unknown · Coverage: 0%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/nimsimd.nim(1, 8) Error: Import intrinsics using nimsimd/sse2 or nimsimd/avx2, etc
```

## Declared requirements

```text
nim >= 1.0.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [nimsimd/avx](https://nimble.eu.org/docs/nimsimd/1.3.2/m-d31f466f7462.md): 192 declarations
- [nimsimd/avx2](https://nimble.eu.org/docs/nimsimd/1.3.2/m-d218a9e96df9.md): 164 declarations
- [nimsimd/bmi1](https://nimble.eu.org/docs/nimsimd/1.3.2/m-9b0233f23e2b.md): 17 declarations
- [nimsimd/bmi2](https://nimble.eu.org/docs/nimsimd/1.3.2/m-68f4e9b8ab36.md): 8 declarations
- [nimsimd/f16c](https://nimble.eu.org/docs/nimsimd/1.3.2/m-59be623fe424.md): 9 declarations
- [nimsimd/fma](https://nimble.eu.org/docs/nimsimd/1.3.2/m-13328edf695f.md): 32 declarations
- [nimsimd/hassimd](https://nimble.eu.org/docs/nimsimd/1.3.2/m-3bd4f5edbccf.md): 3 declarations
- [nimsimd/movbe](https://nimble.eu.org/docs/nimsimd/1.3.2/m-054afc64b800.md): 6 declarations
- [nimsimd/neon](https://nimble.eu.org/docs/nimsimd/1.3.2/m-73a200465660.md): 333 declarations
- [nimsimd/pclmulqdq](https://nimble.eu.org/docs/nimsimd/1.3.2/m-c45e71041c4b.md): 1 declarations
- [nimsimd/popcnt](https://nimble.eu.org/docs/nimsimd/1.3.2/m-fc4c07b8ba82.md): 4 declarations
- [nimsimd/sse2](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.md): 333 declarations
- [nimsimd/sse3](https://nimble.eu.org/docs/nimsimd/1.3.2/m-8d52b5fbb728.md): 10 declarations
- [nimsimd/sse41](https://nimble.eu.org/docs/nimsimd/1.3.2/m-d461bc891490.md): 74 declarations
- [nimsimd/sse42](https://nimble.eu.org/docs/nimsimd/1.3.2/m-8a86ad159393.md): 35 declarations
- [nimsimd/ssse3](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.md): 16 declarations

## API diff

1.3.1 → 1.3.2: 13 added, 0 removed, 3 changed. [1.3.1](https://nimble.eu.org/docs/nimsimd/1.3.1/index.md) → [1.3.2](https://nimble.eu.org/docs/nimsimd/1.3.2/index.md)

```diff
- src/nimsimd/sse2.nim: func mm_set_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8): M128i {.importc: "_mm_set_epi8".}
+ src/nimsimd/sse2.nim: func mm_set_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8 | char): M128i {.importc: "_mm_set_epi8".}
- src/nimsimd/sse2.nim: func mm_set1_epi8(a: int8 | uint8): M128i {.importc: "_mm_set1_epi8".}
+ src/nimsimd/sse2.nim: func mm_set1_epi8(a: int8 | uint8 | char): M128i {.importc: "_mm_set1_epi8".}
- src/nimsimd/sse2.nim: func mm_setr_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: uint8): M128i {.importc: "_mm_setr_epi8".}
+ src/nimsimd/sse2.nim: func mm_setr_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8 | char): M128i {.importc: "_mm_setr_epi8".}
+ src/nimsimd/neon.nim: func vld1_lane_u32(p: pointer, v: uint32x2, lane: int32): uint32x2
+ src/nimsimd/neon.nim: func vld1_lane_u16(p: pointer, v: uint16x4, lane: int32): uint16x4
+ src/nimsimd/neon.nim: func vld1_lane_u8(p: pointer, v: uint8x8, lane: int32): uint8x8
+ src/nimsimd/neon.nim: func vst1_lane_u32(p: pointer, v: uint32x2, lane: int32)
+ src/nimsimd/neon.nim: func vst1_lane_u16(p: pointer, v: uint16x4, lane: int32)
+ src/nimsimd/neon.nim: func vst1_lane_u8(p: pointer, v: uint8x8, lane: int32)
+ src/nimsimd/neon.nim: func vminvq_u8(a: uint8x16): uint8
+ src/nimsimd/neon.nim: func vminv_u8(a: uint8x8): uint8
+ src/nimsimd/neon.nim: func vreinterpret_u32_u8(a: uint8x8): uint32x2
+ src/nimsimd/neon.nim: func vreinterpret_u8_u16(a: uint16x4): uint8x8
+ src/nimsimd/neon.nim: func vreinterpret_u16_u8(a: uint8x8): uint16x4
+ src/nimsimd/neon.nim: func vreinterpret_u8_u32(a: uint32x2): uint8x8
+ src/nimsimd/neon.nim: func uint8x8_immediate(v7, v6, v5, v4, v3, v2, v1, v0: static uint8): uint8x8 {.inline.}
```
