# nimsimd 1.3.1 API

Reference: [nimsimd](https://nimble.eu.org/docs/nimsimd/1.3.1/) · source · 1224 indexed declarations

Commit: e485e9fdf604bd54bd5b2616a34979b7715ff8a7 · Compiler: unknown · Coverage: 0%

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

- [nimsimd/avx](https://nimble.eu.org/docs/nimsimd/1.3.1/m-d31f466f7462.md): 192 declarations
- [nimsimd/avx2](https://nimble.eu.org/docs/nimsimd/1.3.1/m-d218a9e96df9.md): 164 declarations
- [nimsimd/bmi1](https://nimble.eu.org/docs/nimsimd/1.3.1/m-9b0233f23e2b.md): 17 declarations
- [nimsimd/bmi2](https://nimble.eu.org/docs/nimsimd/1.3.1/m-68f4e9b8ab36.md): 8 declarations
- [nimsimd/f16c](https://nimble.eu.org/docs/nimsimd/1.3.1/m-59be623fe424.md): 9 declarations
- [nimsimd/fma](https://nimble.eu.org/docs/nimsimd/1.3.1/m-13328edf695f.md): 32 declarations
- [nimsimd/hassimd](https://nimble.eu.org/docs/nimsimd/1.3.1/m-3bd4f5edbccf.md): 3 declarations
- [nimsimd/movbe](https://nimble.eu.org/docs/nimsimd/1.3.1/m-054afc64b800.md): 6 declarations
- [nimsimd/neon](https://nimble.eu.org/docs/nimsimd/1.3.1/m-73a200465660.md): 320 declarations
- [nimsimd/pclmulqdq](https://nimble.eu.org/docs/nimsimd/1.3.1/m-c45e71041c4b.md): 1 declarations
- [nimsimd/popcnt](https://nimble.eu.org/docs/nimsimd/1.3.1/m-fc4c07b8ba82.md): 4 declarations
- [nimsimd/sse2](https://nimble.eu.org/docs/nimsimd/1.3.1/m-bfa34aa98f03.md): 333 declarations
- [nimsimd/sse3](https://nimble.eu.org/docs/nimsimd/1.3.1/m-8d52b5fbb728.md): 10 declarations
- [nimsimd/sse41](https://nimble.eu.org/docs/nimsimd/1.3.1/m-d461bc891490.md): 74 declarations
- [nimsimd/sse42](https://nimble.eu.org/docs/nimsimd/1.3.1/m-8a86ad159393.md): 35 declarations
- [nimsimd/ssse3](https://nimble.eu.org/docs/nimsimd/1.3.1/m-abb727f60ee0.md): 16 declarations

## API diff

1.3.1 → devel: 139 added, 65 removed, 3 changed. [1.3.1](https://nimble.eu.org/docs/nimsimd/1.3.1/index.md) → [devel](https://nimble.eu.org/docs/nimsimd/devel/index.md)

```diff
- src/nimsimd/sse2.nim: func mm_set_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8): M128i {.importc: "_mm_set_epi8".}
+ src/nimsimd/sse2.nim: func mm_set_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8 | char): M128i {.importc: "_mm_set_epi8".}
- src/nimsimd/sse2.nim: func mm_set1_epi8(a: int8 | uint8): M128i {.importc: "_mm_set1_epi8".}
+ src/nimsimd/sse2.nim: func mm_set1_epi8(a: int8 | uint8 | char): M128i {.importc: "_mm_set1_epi8".}
- src/nimsimd/sse2.nim: func mm_setr_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: uint8): M128i {.importc: "_mm_setr_epi8".}
+ src/nimsimd/sse2.nim: func mm_setr_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8 | char): M128i {.importc: "_mm_setr_epi8".}
- src/nimsimd/hassimd.nim: var simdProcs {.compileTime.}: Table[string, NimNode]
- src/nimsimd/neon.nim: func vld1q_s32(p: pointer): int32x4
- src/nimsimd/neon.nim: func vld1q_u8(p: pointer): uint8x16
- src/nimsimd/neon.nim: func vld1q_u16(p: pointer): uint16x8
- src/nimsimd/neon.nim: func vld1q_u32(p: pointer): uint32x4
- src/nimsimd/neon.nim: func vld1q_u64(p: pointer): uint64x2
- src/nimsimd/neon.nim: func vld1q_f32(p: pointer): float32x4
- src/nimsimd/neon.nim: func vld1_u8(p: pointer): uint8x8
- src/nimsimd/neon.nim: func vld1_u16(p: pointer): uint16x4
- src/nimsimd/neon.nim: func vld1_u32(p: pointer): uint32x2
- src/nimsimd/neon.nim: func vld1_u64(p: pointer): uint64x1
- src/nimsimd/neon.nim: func vld1_f32(p: pointer): float32x2
- src/nimsimd/neon.nim: func vst1q_lane_u8(p: pointer, v: uint8x16, lane: int32)
- src/nimsimd/neon.nim: func vst1q_lane_u16(p: pointer, v: uint16x8, lane: int32)
- src/nimsimd/neon.nim: func vst1q_lane_u32(p: pointer, v: uint32x4, lane: int32)
- src/nimsimd/neon.nim: func vst1q_lane_u64(p: pointer, v: uint64x2, lane: int32)
- src/nimsimd/neon.nim: func vld1q_lane_u8(p: pointer, v: uint8x16, lane: int32): uint8x16
- src/nimsimd/neon.nim: func vld1q_lane_u16(p: pointer, v: uint16x8, lane: int32): uint16x8
- src/nimsimd/neon.nim: func vld1q_lane_u32(p: pointer, v: uint32x4, lane: int32): uint32x4
- src/nimsimd/neon.nim: func vld1q_lane_u64(p: pointer, v: uint64x2, lane: int32): uint64x2
- src/nimsimd/neon.nim: func vld1q_dup_f64(p: pointer): float64x2
- src/nimsimd/neon.nim: func vst1q_s32(p: pointer, v: int32x4)
- src/nimsimd/neon.nim: func vst1q_u8(p: pointer, v: uint8x16)
- src/nimsimd/neon.nim: func vst1q_u16(p: pointer, v: uint16x8)
- src/nimsimd/neon.nim: func vst1q_u32(p: pointer, v: uint32x4)
- src/nimsimd/neon.nim: func vst1q_u64(p: pointer, v: uint64x2)
- src/nimsimd/neon.nim: func vst1q_f32(p: pointer, v: float32x4)
- src/nimsimd/neon.nim: func vst1_u8(p: pointer, v: uint8x8)
- src/nimsimd/neon.nim: func vst1_u16(p: pointer, v: uint16x4)
- src/nimsimd/neon.nim: func vst1_u32(p: pointer, v: uint32x2)
- src/nimsimd/neon.nim: func vst1_u64(p: pointer, v: uint64x1)
- src/nimsimd/neon.nim: func vst1_f32(p: pointer, v: float32x2)
- src/nimsimd/neon.nim: func vst2_u8(p: pointer, v: uint8x8x2)
- src/nimsimd/neon.nim: func vst2_u16(p: pointer, v: uint16x4x2)
- src/nimsimd/neon.nim: func vst2_u32(p: pointer, v: uint32x2x2)
- src/nimsimd/neon.nim: func vst2_u64(p: pointer, v: uint64x1x2)
- src/nimsimd/neon.nim: func vst1_u8_x2(p: pointer, v: uint8x8x2)
- src/nimsimd/neon.nim: func vst1_u16_x2(p: pointer, v: uint16x4x2)
- src/nimsimd/neon.nim: func vst1_u32_x2(p: pointer, v: uint32x2x2)
- src/nimsimd/neon.nim: func vst1_u64_x2(p: pointer, v: uint64x1x2)
- src/nimsimd/neon.nim: func vld4_u8(p: pointer): uint8x8x4
- src/nimsimd/neon.nim: func vld4_u16(p: pointer): uint16x4x4
- src/nimsimd/neon.nim: func vld4_u32(p: pointer): uint32x2x4
- src/nimsimd/neon.nim: func vld4_u64(p: pointer): uint64x1x4
- src/nimsimd/neon.nim: func vld4q_u8(p: pointer): uint8x16x4
- src/nimsimd/neon.nim: func vld4q_u16(p: pointer): uint16x8x4
- src/nimsimd/neon.nim: func vld4q_u32(p: pointer): uint32x4x4
- src/nimsimd/neon.nim: func vld4q_u64(p: pointer): uint64x2x4
- src/nimsimd/neon.nim: func vst2q_s32(p: pointer, a: int32x4x2)
- src/nimsimd/neon.nim: func vst4q_u8(p: pointer, a: uint8x16x4)
- src/nimsimd/neon.nim: func vst4q_u16(p: pointer, a: uint16x8x4)
- src/nimsimd/neon.nim: func vst4q_u32(p: pointer, a: uint32x4x4)
- src/nimsimd/neon.nim: func vst4q_u64(p: pointer, a: uint64x2x4)
- src/nimsimd/neon.nim: func vst4_u8(p: pointer, a: uint8x8x4)
- src/nimsimd/neon.nim: func vst4_u16(p: pointer, a: uint16x4x4)
- src/nimsimd/neon.nim: func vst4_u32(p: pointer, a: uint32x2x4)
- src/nimsimd/neon.nim: func vst4_u64(p: pointer, a: uint64x1x4)
- src/nimsimd/neon.nim: func vld4q_dup_u8(p: pointer): uint8x16x4
- src/nimsimd/neon.nim: func vld4q_dup_u16(p: pointer): uint16x8x4
- src/nimsimd/neon.nim: func vld4q_dup_u32(p: pointer): uint32x4x4
- src/nimsimd/neon.nim: func vld4q_dup_u64(p: pointer): uint64x2x4
- src/nimsimd/neon.nim: func vst1q_u8_x4(p: pointer, a: uint8x16x4)
- src/nimsimd/neon.nim: func vst1q_u16_x4(p: pointer, a: uint16x8x4)
- src/nimsimd/neon.nim: func vst1q_u32_x4(p: pointer, a: uint32x4x4)
- src/nimsimd/neon.nim: func vst1q_u64_x4(p: pointer, a: uint64x2x4)
+ src/nimsimd/neon.nim: type int64x2 {.importc: "int64x2_t".} = object
+ src/nimsimd/neon.nim: func vmovq_n_s64(a: int64): int64x2
+ src/nimsimd/neon.nim: func vdupq_n_u8(a: uint8): uint8x16
+ src/nimsimd/neon.nim: func vdupq_n_u16(a: uint16): uint16x8
+ src/nimsimd/neon.nim: func vdupq_n_u32(a: uint32): uint32x4
+ src/nimsimd/neon.nim: func vdupq_n_u64(a: uint64): uint64x2
+ src/nimsimd/neon.nim: func vdupq_n_s32(a: int32): int32x4
+ src/nimsimd/neon.nim: func vdupq_n_f32(a: float32): float32x4
+ src/nimsimd/neon.nim: func vdupq_n_f64(a: float64): float64x2
+ src/nimsimd/neon.nim: func vdup_n_u8(a: uint8): uint8x8
+ src/nimsimd/neon.nim: func vdup_n_u16(a: uint16): uint16x4
+ src/nimsimd/neon.nim: func vdup_n_u32(a: uint32): uint32x2
+ src/nimsimd/neon.nim: func vdup_n_u64(a: uint64): uint64x1
+ src/nimsimd/neon.nim: func vdup_n_f32(a: float32): float32x2
+ src/nimsimd/neon.nim: template vld1q_s32(p: pointer): int32x4
+ src/nimsimd/neon.nim: template vld1q_u8(p: pointer): uint8x16
+ src/nimsimd/neon.nim: template vld1q_u16(p: pointer): uint16x8
+ src/nimsimd/neon.nim: template vld1q_u32(p: pointer): uint32x4
+ src/nimsimd/neon.nim: template vld1q_u64(p: pointer): uint64x2
+ src/nimsimd/neon.nim: template vld1q_f32(p: pointer): float32x4
+ src/nimsimd/neon.nim: template vld1_u8(p: pointer): uint8x8
+ src/nimsimd/neon.nim: template vld1_u16(p: pointer): uint16x4
+ src/nimsimd/neon.nim: template vld1_u32(p: pointer): uint32x2
+ src/nimsimd/neon.nim: template vld1_u64(p: pointer): uint64x1
+ src/nimsimd/neon.nim: template vld1_f32(p: pointer): float32x2
+ src/nimsimd/neon.nim: func vaddq_s32(a, b: int32x4): int32x4
+ src/nimsimd/neon.nim: func vaddq_s64(a, b: int64x2): int64x2
+ src/nimsimd/neon.nim: template vst1q_lane_u8(p: pointer, v: uint8x16, lane: int32)
+ src/nimsimd/neon.nim: template vst1q_lane_u16(p: pointer, v: uint16x8, lane: int32)
+ src/nimsimd/neon.nim: template vst1q_lane_u32(p: pointer, v: uint32x4, lane: int32)
+ src/nimsimd/neon.nim: template vst1q_lane_u64(p: pointer, v: uint64x2, lane: int32)
+ src/nimsimd/neon.nim: template vld1q_lane_u8(p: pointer, v: uint8x16, lane: int32): uint8x16
+ src/nimsimd/neon.nim: template vld1q_lane_u16(p: pointer, v: uint16x8, lane: int32): uint16x8
+ src/nimsimd/neon.nim: template vld1q_lane_u32(p: pointer, v: uint32x4, lane: int32): uint32x4
+ src/nimsimd/neon.nim: template vld1q_lane_u64(p: pointer, v: uint64x2, lane: int32): uint64x2
+ src/nimsimd/neon.nim: template vld1_lane_u32(p: pointer, v: uint32x2, lane: int32): uint32x2
+ src/nimsimd/neon.nim: template vld1_lane_u16(p: pointer, v: uint16x4, lane: int32): uint16x4
+ src/nimsimd/neon.nim: template vld1_lane_u8(p: pointer, v: uint8x8, lane: int32): uint8x8
+ src/nimsimd/neon.nim: template vld1q_dup_f64(p: pointer): float64x2
+ src/nimsimd/neon.nim: template vst1q_s32(p: pointer, v: int32x4)
+ src/nimsimd/neon.nim: template vst1q_u8(p: pointer, v: uint8x16)
+ src/nimsimd/neon.nim: template vst1q_u16(p: pointer, v: uint16x8)
+ src/nimsimd/neon.nim: template vst1q_u32(p: pointer, v: uint32x4)
+ src/nimsimd/neon.nim: template vst1q_u64(p: pointer, v: uint64x2)
+ src/nimsimd/neon.nim: template vst1q_f32(p: pointer, v: float32x4)
+ src/nimsimd/neon.nim: template vst1_u8(p: pointer, v: uint8x8)
+ src/nimsimd/neon.nim: template vst1_u16(p: pointer, v: uint16x4)
+ src/nimsimd/neon.nim: template vst1_u32(p: pointer, v: uint32x2)
+ src/nimsimd/neon.nim: template vst1_u64(p: pointer, v: uint64x1)
+ src/nimsimd/neon.nim: template vst1_f32(p: pointer, v: float32x2)
+ src/nimsimd/neon.nim: template vst1_lane_u32(p: pointer, v: uint32x2, lane: int32)
+ src/nimsimd/neon.nim: template vst1_lane_u16(p: pointer, v: uint16x4, lane: int32)
+ src/nimsimd/neon.nim: template vst1_lane_u8(p: pointer, v: uint8x8, lane: int32)
+ src/nimsimd/neon.nim: template vst2_u8(p: pointer, v: uint8x8x2)
+ src/nimsimd/neon.nim: template vst2_u16(p: pointer, v: uint16x4x2)
+ src/nimsimd/neon.nim: template vst2_u32(p: pointer, v: uint32x2x2)
+ src/nimsimd/neon.nim: template vst2_u64(p: pointer, v: uint64x1x2)
+ src/nimsimd/neon.nim: template vst1_u8_x2(p: pointer, v: uint8x8x2)
+ src/nimsimd/neon.nim: template vst1_u16_x2(p: pointer, v: uint16x4x2)
+ src/nimsimd/neon.nim: template vst1_u32_x2(p: pointer, v: uint32x2x2)
+ src/nimsimd/neon.nim: template vst1_u64_x2(p: pointer, v: uint64x1x2)
+ src/nimsimd/neon.nim: template vld4_u8(p: pointer): uint8x8x4
+ src/nimsimd/neon.nim: template vld4_u16(p: pointer): uint16x4x4
+ src/nimsimd/neon.nim: template vld4_u32(p: pointer): uint32x2x4
+ src/nimsimd/neon.nim: template vld4_u64(p: pointer): uint64x1x4
+ src/nimsimd/neon.nim: template vld4q_u8(p: pointer): uint8x16x4
+ src/nimsimd/neon.nim: template vld4q_u16(p: pointer): uint16x8x4
+ src/nimsimd/neon.nim: template vld4q_u32(p: pointer): uint32x4x4
+ src/nimsimd/neon.nim: template vld4q_u64(p: pointer): uint64x2x4
+ src/nimsimd/neon.nim: template vst2q_s32(p: pointer, a: int32x4x2)
+ src/nimsimd/neon.nim: template vst4q_u8(p: pointer, a: uint8x16x4)
+ src/nimsimd/neon.nim: template vst4q_u16(p: pointer, a: uint16x8x4)
+ src/nimsimd/neon.nim: template vst4q_u32(p: pointer, a: uint32x4x4)
+ src/nimsimd/neon.nim: template vst4q_u64(p: pointer, a: uint64x2x4)
+ src/nimsimd/neon.nim: template vst4_u8(p: pointer, a: uint8x8x4)
+ src/nimsimd/neon.nim: template vst4_u16(p: pointer, a: uint16x4x4)
+ src/nimsimd/neon.nim: template vst4_u32(p: pointer, a: uint32x2x4)
+ src/nimsimd/neon.nim: template vst4_u64(p: pointer, a: uint64x1x4)
+ src/nimsimd/neon.nim: template vld4q_dup_u8(p: pointer): uint8x16x4
+ src/nimsimd/neon.nim: template vld4q_dup_u16(p: pointer): uint16x8x4
+ src/nimsimd/neon.nim: template vld4q_dup_u32(p: pointer): uint32x4x4
+ src/nimsimd/neon.nim: template vld4q_dup_u64(p: pointer): uint64x2x4
+ src/nimsimd/neon.nim: template vst1q_u8_x4(p: pointer, a: uint8x16x4)
+ src/nimsimd/neon.nim: template vst1q_u16_x4(p: pointer, a: uint16x8x4)
+ src/nimsimd/neon.nim: template vst1q_u32_x4(p: pointer, a: uint32x4x4)
+ src/nimsimd/neon.nim: template vst1q_u64_x4(p: pointer, a: uint64x2x4)
+ src/nimsimd/neon.nim: func vzip2q_u8(a, b: uint8x16): uint8x16
+ src/nimsimd/neon.nim: func vzip2q_u16(a, b: uint16x8): uint16x8
+ src/nimsimd/neon.nim: func vzip2q_u32(a, b: uint32x4): uint32x4
+ src/nimsimd/neon.nim: func vzip2q_u64(a, b: uint64x2): uint64x2
+ src/nimsimd/neon.nim: func vshlq_n_s32(a: int32x4, n: int): int32x4
+ src/nimsimd/neon.nim: func vshrq_n_s64(a: int64x2, n: int): int64x2
+ src/nimsimd/neon.nim: func vshlq_n_s64(a: int64x2, n: int): int64x2
+ src/nimsimd/neon.nim: func vsriq_n_u8(a, b: uint8x16, n: int): uint8x16
+ src/nimsimd/neon.nim: func vsriq_n_u16(a, b: uint16x8, n: int): uint16x8
+ src/nimsimd/neon.nim: func vsriq_n_u32(a, b: uint32x4, n: int): uint32x4
+ src/nimsimd/neon.nim: func vsriq_n_u64(a, b: uint64x2, n: int): uint64x2
+ src/nimsimd/neon.nim: func vsliq_n_u8(a, b: uint8x16, n: int): uint8x16
+ src/nimsimd/neon.nim: func vsliq_n_u16(a, b: uint16x8, n: int): uint16x8
+ src/nimsimd/neon.nim: func vsliq_n_u32(a, b: uint32x4, n: int): uint32x4
+ src/nimsimd/neon.nim: func vsliq_n_u64(a, b: uint64x2, n: int): uint64x2
+ src/nimsimd/neon.nim: func vrev32q_u8(a: uint8x16): uint8x16
+ src/nimsimd/neon.nim: func vrev32q_u16(a: uint16x8): uint16x8
+ src/nimsimd/neon.nim: func vcvtq_f32_u32(a: uint32x4): float32x4
+ src/nimsimd/neon.nim: func vcvtq_u32_f32(a: float32x4): uint32x4
+ src/nimsimd/neon.nim: func vcvtq_s64_f64(a: float64x2): int64x2
+ src/nimsimd/neon.nim: func vcvtq_f64_s64(a: int64x2): float64x2
+ src/nimsimd/neon.nim: func vminvq_u8(a: uint8x16): uint8
+ src/nimsimd/neon.nim: func vminv_u8(a: uint8x8): uint8
+ src/nimsimd/neon.nim: func vqtbl2q_u8(t: uint8x16x2, idx: uint8x16): uint8x16
+ src/nimsimd/neon.nim: func vqtbl3q_u8(t: uint8x16x3, idx: uint8x16): uint8x16
+ src/nimsimd/neon.nim: func vqtbl4q_u8(t: uint8x16x4, idx: uint8x16): uint8x16
+ src/nimsimd/neon.nim: func vreinterpretq_u16_u32(a: uint32x4): uint16x8
+ src/nimsimd/neon.nim: func vreinterpretq_u32_u16(a: uint16x8): uint32x4
+ src/nimsimd/neon.nim: func vreinterpret_u32_u8(a: uint8x8): uint32x2
+ src/nimsimd/neon.nim: func vreinterpret_u8_u16(a: uint16x4): uint8x8
+ src/nimsimd/neon.nim: func vreinterpret_u16_u8(a: uint8x8): uint16x4
+ src/nimsimd/neon.nim: func vreinterpret_u8_u32(a: uint32x2): uint8x8
+ src/nimsimd/neon.nim: template vld1q_f64(p: pointer): float64x2
+ src/nimsimd/neon.nim: template vst1q_f64(p: pointer, v: float64x2)
+ src/nimsimd/neon.nim: func vaddq_f64(a, b: float64x2): float64x2
+ src/nimsimd/neon.nim: func vsubq_f64(a, b: float64x2): float64x2
+ src/nimsimd/neon.nim: func vmulq_f64(a, b: float64x2): float64x2
+ src/nimsimd/neon.nim: func vdivq_f64(a, b: float64x2): float64x2
+ src/nimsimd/neon.nim: func vnegq_f64(a: float64x2): float64x2
+ src/nimsimd/neon.nim: func vabsq_f64(a: float64x2): float64x2
+ src/nimsimd/neon.nim: func vminq_f64(a, b: float64x2): float64x2
+ src/nimsimd/neon.nim: func vmaxq_f64(a, b: float64x2): float64x2
+ src/nimsimd/neon.nim: func vceqq_f64(a, b: float64x2): uint64x2
+ src/nimsimd/neon.nim: func vcgtq_f64(a, b: float64x2): uint64x2
+ src/nimsimd/neon.nim: func vcltq_f64(a, b: float64x2): uint64x2
+ src/nimsimd/neon.nim: func vcgeq_f64(a, b: float64x2): uint64x2
+ src/nimsimd/neon.nim: func vcleq_f64(a, b: float64x2): uint64x2
+ src/nimsimd/neon.nim: func vbslq_f64(a: uint64x2, b, c: float64x2): float64x2
+ src/nimsimd/neon.nim: func vreinterpretq_f64_u64(a: uint64x2): float64x2
+ src/nimsimd/neon.nim: func vreinterpretq_u64_f64(a: float64x2): uint64x2
+ src/nimsimd/neon.nim: func vreinterpretq_f64_s64(a: int64x2): float64x2
+ src/nimsimd/neon.nim: func vreinterpretq_s64_f64(a: float64x2): int64x2
+ src/nimsimd/neon.nim: func uint8x8_immediate(v7, v6, v5, v4, v3, v2, v1, v0: static uint8): uint8x8 {.inline.}
```
