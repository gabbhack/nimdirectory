# nimsimd/sse2 — nimsimd 1.3.2

[Version index](https://nimble.eu.org/docs/nimsimd/1.3.2/index.md) · [Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type M128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L4) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-672b02422ce1)

```nim
type M128 {.importc: "__m128", header: "xmmintrin.h", bycopy.} = object
```

## type M128i

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L5) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ccaa07f1c937)

```nim
type M128i {.importc: "__m128i", header: "emmintrin.h", bycopy.} = object
```

## type M128d

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-89e9f365110c)

```nim
type M128d {.importc: "__m128d", header: "emmintrin.h", bycopy.} = object
```

## template MM\_SHUFFLE

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fd4cbcd9bc57)

```nim
template MM_SHUFFLE(z, y, x, w: int | uint): int32
```

## const MM\_HINT\_T0

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e0c4e692275d)

```nim
const MM_HINT_T0: int32 = 3
```

## const MM\_HINT\_T1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L15) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-479995f0c69e)

```nim
const MM_HINT_T1: int32 = 2
```

## const MM\_HINT\_T2

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-47fa7ed1e087)

```nim
const MM_HINT_T2: int32 = 1
```

## const MM\_HINT\_NTA

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4d4ee3e51253)

```nim
const MM_HINT_NTA: int32 = 0
```

## const MM\_HINT\_ET0

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7f93ad8a0d66)

```nim
const MM_HINT_ET0: int32 = 7
```

## const MM\_HINT\_ET1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L19) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-aad2db3e41ce)

```nim
const MM_HINT_ET1: int32 = 6
```

## func mm\_malloc

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4f4db168da81)

```nim
func mm_malloc(size, align: int): pointer {.importc: "_mm_malloc".}
```

## func mm\_sfence

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L22) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-263d6e95b50d)

```nim
func mm_sfence() {.importc: "_mm_sfence".}
```

## func mm\_free

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-aa7a250f4e62)

```nim
func mm_free(p: pointer) {.importc: "_mm_free".}
```

## func mm\_prefetch

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0b4dac4ac806)

```nim
func mm_prefetch(p: pointer, i: int32) {.importc: "_mm_prefetch".}
```

## func mm\_add\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L30) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-796bbf383c18)

```nim
func mm_add_ps(a, b: M128): M128 {.importc: "_mm_add_ps".}
```

## func mm\_add\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5ce881da3fab)

```nim
func mm_add_ss(a, b: M128): M128 {.importc: "_mm_add_ss".}
```

## func mm\_and\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-744423e568b1)

```nim
func mm_and_ps(a, b: M128): M128 {.importc: "_mm_and_ps".}
```

## func mm\_andnot\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L36) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6159f9b6cc6c)

```nim
func mm_andnot_ps(a, b: M128): M128 {.importc: "_mm_andnot_ps".}
```

## func mm\_cmpeq\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e4d44a5fc449)

```nim
func mm_cmpeq_ps(a, b: M128): M128 {.importc: "_mm_cmpeq_ps".}
```

## func mm\_cmpeq\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-61d904fc1f20)

```nim
func mm_cmpeq_ss(a, b: M128): M128 {.importc: "_mm_cmpeq_ss".}
```

## func mm\_cmpge\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L42) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d8a8cec6f0da)

```nim
func mm_cmpge_ps(a, b: M128): M128 {.importc: "_mm_cmpge_ps".}
```

## func mm\_cmpge\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L44) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6d85acaa27e2)

```nim
func mm_cmpge_ss(a, b: M128): M128 {.importc: "_mm_cmpge_ss".}
```

## func mm\_cmpgt\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L46) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c3c5bffa9816)

```nim
func mm_cmpgt_ps(a, b: M128): M128 {.importc: "_mm_cmpgt_ps".}
```

## func mm\_cmpgt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-24285a7600ca)

```nim
func mm_cmpgt_ss(a, b: M128): M128 {.importc: "_mm_cmpgt_ss".}
```

## func mm\_cmple\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L50) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7dfdd190731f)

```nim
func mm_cmple_ps(a, b: M128): M128 {.importc: "_mm_cmple_ps".}
```

## func mm\_cmple\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ce526c6302f7)

```nim
func mm_cmple_ss(a, b: M128): M128 {.importc: "_mm_cmple_ss".}
```

## func mm\_cmplt\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L54) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0784528a274d)

```nim
func mm_cmplt_ps(a, b: M128): M128 {.importc: "_mm_cmplt_ps".}
```

## func mm\_cmplt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L56) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a97f30ec3b28)

```nim
func mm_cmplt_ss(a, b: M128): M128 {.importc: "_mm_cmplt_ss".}
```

## func mm\_cmpneq\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L58) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8276006c0ee1)

```nim
func mm_cmpneq_ps(a, b: M128): M128 {.importc: "_mm_cmpneq_ps".}
```

## func mm\_cmpneq\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L60) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b41bfefe7d9c)

```nim
func mm_cmpneq_ss(a, b: M128): M128 {.importc: "_mm_cmpneq_ss".}
```

## func mm\_cmpnge\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L62) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-37627d73e2a4)

```nim
func mm_cmpnge_ps(a, b: M128): M128 {.importc: "_mm_cmpnge_ps".}
```

## func mm\_cmpnge\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-270232535bab)

```nim
func mm_cmpnge_ss(a, b: M128): M128 {.importc: "_mm_cmpnge_ss".}
```

## func mm\_cmpngt\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L66) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-81575d4fd7b3)

```nim
func mm_cmpngt_ps(a, b: M128): M128 {.importc: "_mm_cmpngt_ps".}
```

## func mm\_cmpngt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L68) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-23b9023a34a7)

```nim
func mm_cmpngt_ss(a, b: M128): M128 {.importc: "_mm_cmpngt_ss".}
```

## func mm\_cmpnle\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L70) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-89fbd587dcf2)

```nim
func mm_cmpnle_ps(a, b: M128): M128 {.importc: "_mm_cmpnle_ps".}
```

## func mm\_cmpnle\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L72) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-56608afd1f15)

```nim
func mm_cmpnle_ss(a, b: M128): M128 {.importc: "_mm_cmpnle_ss".}
```

## func mm\_cmpnlt\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L74) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-dd562f0afdd2)

```nim
func mm_cmpnlt_ps(a, b: M128): M128 {.importc: "_mm_cmpnlt_ps".}
```

## func mm\_cmpnlt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L76) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e0c9f1e4f275)

```nim
func mm_cmpnlt_ss(a, b: M128): M128 {.importc: "_mm_cmpnlt_ss".}
```

## func mm\_cmpord\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L78) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f61034977f4f)

```nim
func mm_cmpord_ps(a, b: M128): M128 {.importc: "_mm_cmpord_ps".}
```

## func mm\_cmpord\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L80) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b8cde535b9d8)

```nim
func mm_cmpord_ss(a, b: M128): M128 {.importc: "_mm_cmpord_ss".}
```

## func mm\_cmpunord\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L82) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f3a2166462f5)

```nim
func mm_cmpunord_ps(a, b: M128): M128 {.importc: "_mm_cmpunord_ps".}
```

## func mm\_cmpunord\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L84) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2808ba23d7dd)

```nim
func mm_cmpunord_ss(a, b: M128): M128 {.importc: "_mm_cmpunord_ss".}
```

## func mm\_comieq\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L86) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-14fa999a970e)

```nim
func mm_comieq_ss(a, b: M128): int32 {.importc: "_mm_comieq_ss".}
```

## func mm\_comige\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L88) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-cdab54ac0f1c)

```nim
func mm_comige_ss(a, b: M128): int32 {.importc: "_mm_comige_ss".}
```

## func mm\_comigt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L90) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e6a102a124f0)

```nim
func mm_comigt_ss(a, b: M128): int32 {.importc: "_mm_comigt_ss".}
```

## func mm\_comile\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L92) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-86d221987434)

```nim
func mm_comile_ss(a, b: M128): int32 {.importc: "_mm_comile_ss".}
```

## func mm\_comilt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L94) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-21222d9e7b6d)

```nim
func mm_comilt_ss(a, b: M128): int32 {.importc: "_mm_comilt_ss".}
```

## func mm\_comineq\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L96) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6590ab0412de)

```nim
func mm_comineq_ss(a, b: M128): int32 {.importc: "_mm_comineq_ss".}
```

## func mm\_cvt\_si2ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L98) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bdb864234be4)

```nim
func mm_cvt_si2ss(a: M128, b: int32): M128 {.importc: "_mm_cvt_si2ss".}
```

## func mm\_cvt\_ss2si

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L100) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3ea0eb6bdb35)

```nim
func mm_cvt_ss2si(a: M128): int32 {.importc: "_mm_cvt_ss2si".}
```

## func mm\_cvtsi32\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L102) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c5f33ab0dfdb)

```nim
func mm_cvtsi32_ss(a: M128, b: int32): M128 {.importc: "_mm_cvtsi32_ss".}
```

## func mm\_cvtss\_f32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L104) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d51610e40ab3)

```nim
func mm_cvtss_f32(a: M128): float32 {.importc: "_mm_cvtss_f32".}
```

## func mm\_cvtss\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L106) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a57238557ef0)

```nim
func mm_cvtss_si32(a: M128): int32 {.importc: "_mm_cvtss_si32".}
```

## func mm\_cvtss\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L108) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4e37b5924bb8)

```nim
func mm_cvtss_si64(a: M128): int64 {.importc: "_mm_cvtss_si64".}
```

## func mm\_cvtt\_ss2si

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c28f728f7c22)

```nim
func mm_cvtt_ss2si(a: M128): int32 {.importc: "_mm_cvtt_ss2si".}
```

## func mm\_cvttss\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-44ff9ae90252)

```nim
func mm_cvttss_si32(a: M128): int32 {.importc: "_mm_cvttss_si32".}
```

## func mm\_cvttss\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L114) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-cb38321ba6d5)

```nim
func mm_cvttss_si64(a: M128): int64 {.importc: "_mm_cvttss_si64".}
```

## func mm\_div\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L116) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-262b9444adcb)

```nim
func mm_div_ps(a, b: M128): M128 {.importc: "_mm_div_ps".}
```

## func mm\_div\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L118) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2c6f82d8f957)

```nim
func mm_div_ss(a, b: M128): M128 {.importc: "_mm_div_ss".}
```

## func mm\_load\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L120) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9f7d0a07d71d)

```nim
func mm_load_ps(p: pointer): M128 {.importc: "_mm_load_ps".}
```

## func mm\_load\_ps1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L122) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e3f97efd1c4b)

```nim
func mm_load_ps1(p: pointer): M128 {.importc: "_mm_load_ps1".}
```

## func mm\_load\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L124) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-41f894cdb31a)

```nim
func mm_load_ss(p: pointer): M128 {.importc: "_mm_load_ss".}
```

## func mm\_load1\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L126) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3b60330455b8)

```nim
func mm_load1_ps(p: pointer): M128 {.importc: "_mm_load1_ps".}
```

## func mm\_loadr\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L128) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f8b058823c34)

```nim
func mm_loadr_ps(p: pointer): M128 {.importc: "_mm_loadr_ps".}
```

## func mm\_loadu\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L130) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1b50c8c5d95c)

```nim
func mm_loadu_ps(p: pointer): M128 {.importc: "_mm_loadu_ps".}
```

## func mm\_loadu\_si16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L132) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5f0881d850d8)

```nim
func mm_loadu_si16(p: pointer): M128 {.importc: "_mm_loadu_si16".}
```

## func mm\_loadu\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L134) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-32f3b3bd5d85)

```nim
func mm_loadu_si64(p: pointer): M128 {.importc: "_mm_loadu_si64".}
```

## func mm\_max\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L136) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-21e38c5db0c1)

```nim
func mm_max_ps(a, b: M128): M128 {.importc: "_mm_max_ps".}
```

## func mm\_max\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L138) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-53bf06c095a6)

```nim
func mm_max_ss(a, b: M128): M128 {.importc: "_mm_max_ss".}
```

## func mm\_min\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L140) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-919b9b9dcf2f)

```nim
func mm_min_ps(a, b: M128): M128 {.importc: "_mm_min_ps".}
```

## func mm\_min\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L142) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4a09f06b3cf0)

```nim
func mm_min_ss(a, b: M128): M128 {.importc: "_mm_min_ss".}
```

## func mm\_move\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L144) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4c951ccefc4d)

```nim
func mm_move_ss(a, b: M128): M128 {.importc: "_mm_move_ss".}
```

## func mm\_movehl\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L146) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a370ca7a0462)

```nim
func mm_movehl_ps(a, b: M128): M128 {.importc: "_mm_movehl_ps".}
```

## func mm\_movelh\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L148) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-365926c2144c)

```nim
func mm_movelh_ps(a, b: M128): M128 {.importc: "_mm_movelh_ps".}
```

## func mm\_movemask\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L150) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-da3c40f76845)

```nim
func mm_movemask_ps(a: M128): int32 {.importc: "_mm_movemask_ps".}
```

## func mm\_mul\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L152) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c7ff60e93984)

```nim
func mm_mul_ps(a, b: M128): M128 {.importc: "_mm_mul_ps".}
```

## func mm\_mul\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L154) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fb727324c443)

```nim
func mm_mul_ss(a, b: M128): M128 {.importc: "_mm_mul_ss".}
```

## func mm\_or\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L156) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c7921e4c291b)

```nim
func mm_or_ps(a, b: M128): M128 {.importc: "_mm_or_ps".}
```

## func mm\_rcp\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L158) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5e0c797a23ee)

```nim
func mm_rcp_ps(a: M128): M128 {.importc: "_mm_rcp_ps".}
```

## func mm\_rcp\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L160) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-daccdd0ceafd)

```nim
func mm_rcp_ss(a: M128): M128 {.importc: "_mm_rcp_ss".}
```

## func mm\_rsqrt\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L162) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e82ac85bef29)

```nim
func mm_rsqrt_ps(a: M128): M128 {.importc: "_mm_rsqrt_ps".}
```

## func mm\_rsqrt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L164) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9ba6d7767124)

```nim
func mm_rsqrt_ss(a: M128): M128 {.importc: "_mm_rsqrt_ss".}
```

## func mm\_set\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L166) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3ba54126f211)

```nim
func mm_set_ps(a, b, c, d: float32): M128 {.importc: "_mm_set_ps".}
```

## func mm\_set\_ps1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L168) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4dc99e70ee6d)

```nim
func mm_set_ps1(a: float32): M128 {.importc: "_mm_set_ps1".}
```

## func mm\_set\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L170) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fe918c0942ce)

```nim
func mm_set_ss(a: float32): M128 {.importc: "_mm_set_ss".}
```

## func mm\_set1\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L172) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0419c11c798a)

```nim
func mm_set1_ps(a: float32): M128 {.importc: "_mm_set1_ps".}
```

## func mm\_setr\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L174) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6a7555cf2c62)

```nim
func mm_setr_ps(a, b, c, d: float32): M128 {.importc: "_mm_setr_ps".}
```

## func mm\_setzero\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L176) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f98fe525fcea)

```nim
func mm_setzero_ps(): M128 {.importc: "_mm_setzero_ps".}
```

## func mm\_shuffle\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L178) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ac83c70b06a9)

```nim
func mm_shuffle_ps(a, b: M128, imm8: int32 | uint32): M128 {.importc: "_mm_shuffle_ps".}
```

## func mm\_sqrt\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L180) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f2b59c6464b5)

```nim
func mm_sqrt_ps(a: M128): M128 {.importc: "_mm_sqrt_ps".}
```

## func mm\_sqrt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L182) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fd8197adc848)

```nim
func mm_sqrt_ss(a: M128): M128 {.importc: "_mm_sqrt_ss".}
```

## func mm\_store\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L184) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-802ed4264c96)

```nim
func mm_store_ps(p: pointer, a: M128) {.importc: "_mm_store_ps".}
```

## func mm\_store\_ps1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L186) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2d8ae0eeb247)

```nim
func mm_store_ps1(p: pointer, a: M128) {.importc: "_mm_store_ps1".}
```

## func mm\_store\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L188) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-18fa9359c80b)

```nim
func mm_store_ss(p: pointer, a: M128) {.importc: "_mm_store_ss".}
```

## func mm\_store1\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L190) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4b2be7b1fb3a)

```nim
func mm_store1_ps(p: pointer, a: M128) {.importc: "_mm_store1_ps".}
```

## func mm\_storer\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L192) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fdb0f4eb8a13)

```nim
func mm_storer_ps(p: pointer, a: M128) {.importc: "_mm_storer_ps".}
```

## template mm\_storeu\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L196) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fd18c120db71)

```nim
template mm_storeu_ps(p: pointer, a: M128)
```

## func mm\_storeu\_si16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L199) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f6ae2eea65cc)

```nim
func mm_storeu_si16(p: pointer, a: M128) {.importc: "_mm_storeu_si16".}
```

## func mm\_storeu\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L201) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2beb3d332bde)

```nim
func mm_storeu_si64(p: pointer, a: M128) {.importc: "_mm_storeu_si64".}
```

## func mm\_stream\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L203) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5c2a6212bf77)

```nim
func mm_stream_ps(p: pointer, a: M128) {.importc: "_mm_stream_ps".}
```

## func mm\_sub\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L205) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-297fc427f27e)

```nim
func mm_sub_ps(a, b: M128): M128 {.importc: "_mm_sub_ps".}
```

## func mm\_sub\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L207) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b049b16ffec3)

```nim
func mm_sub_ss(a, b: M128): M128 {.importc: "_mm_sub_ss".}
```

## func mm\_ucomieq\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L209) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0551c6c63581)

```nim
func mm_ucomieq_ss(a, b: M128): int32 {.importc: "_mm_ucomieq_ss".}
```

## func mm\_ucomige\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L211) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3ff411162a96)

```nim
func mm_ucomige_ss(a, b: M128): int32 {.importc: "_mm_ucomige_ss".}
```

## func mm\_ucomigt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L213) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8ae9917fdafd)

```nim
func mm_ucomigt_ss(a, b: M128): int32 {.importc: "_mm_ucomigt_ss".}
```

## func mm\_ucomile\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L215) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-89a0117b29a7)

```nim
func mm_ucomile_ss(a, b: M128): int32 {.importc: "_mm_ucomile_ss".}
```

## func mm\_ucomilt\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L217) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d9fdde8f6f2b)

```nim
func mm_ucomilt_ss(a, b: M128): int32 {.importc: "_mm_ucomilt_ss".}
```

## func mm\_ucomineq\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L219) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-84e429c0f79d)

```nim
func mm_ucomineq_ss(a, b: M128): int32 {.importc: "_mm_ucomineq_ss".}
```

## func mm\_undefined\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L221) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-564a784954fa)

```nim
func mm_undefined_ps(): M128 {.importc: "_mm_undefined_ps".}
```

## func mm\_unpackhi\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L223) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c8b33ecaaca8)

```nim
func mm_unpackhi_ps(a, b: M128): M128 {.importc: "_mm_unpackhi_ps".}
```

## func mm\_unpacklo\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L225) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-dbbbb4c0a8b8)

```nim
func mm_unpacklo_ps(a, b: M128): M128 {.importc: "_mm_unpacklo_ps".}
```

## func mm\_xor\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L227) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1506952cd8e6)

```nim
func mm_xor_ps(a, b: M128): M128 {.importc: "_mm_xor_ps".}
```

## func mm\_add\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L233) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-153f65c3e57d)

```nim
func mm_add_epi16(a, b: M128i): M128i {.importc: "_mm_add_epi16".}
```

## func mm\_add\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L235) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-aa50d7fb1776)

```nim
func mm_add_epi32(a, b: M128i): M128i {.importc: "_mm_add_epi32".}
```

## func mm\_add\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L237) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-531e3662504f)

```nim
func mm_add_epi64(a, b: M128i): M128i {.importc: "_mm_add_epi64".}
```

## func mm\_add\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L239) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6360e3af3e54)

```nim
func mm_add_epi8(a, b: M128i): M128i {.importc: "_mm_add_epi8".}
```

## func mm\_add\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L241) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-43cd0bbb45ea)

```nim
func mm_add_pd(a, b: M128d): M128d {.importc: "_mm_add_pd".}
```

## func mm\_add\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L243) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6c3c87946056)

```nim
func mm_add_sd(a, b: M128d): M128d {.importc: "_mm_add_sd".}
```

## func mm\_adds\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L245) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a37e4392b165)

```nim
func mm_adds_epi16(a, b: M128i): M128i {.importc: "_mm_adds_epi16".}
```

## func mm\_adds\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L247) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c391ad7a35e9)

```nim
func mm_adds_epi8(a, b: M128i): M128i {.importc: "_mm_adds_epi8".}
```

## func mm\_adds\_epu16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L249) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b28320b3ceb7)

```nim
func mm_adds_epu16(a, b: M128i): M128i {.importc: "_mm_adds_epu16".}
```

## func mm\_adds\_epu8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L251) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9bb137cc96a9)

```nim
func mm_adds_epu8(a, b: M128i): M128i {.importc: "_mm_adds_epu8".}
```

## func mm\_and\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L253) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e47691379a39)

```nim
func mm_and_pd(a, b: M128d): M128d {.importc: "_mm_and_pd".}
```

## func mm\_and\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L255) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c2ff71f6839e)

```nim
func mm_and_si128(a, b: M128i): M128i {.importc: "_mm_and_si128".}
```

## func mm\_andnot\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L257) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-37f0d3422d55)

```nim
func mm_andnot_pd(a, b: M128d): M128d {.importc: "_mm_andnot_pd".}
```

## func mm\_andnot\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L259) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-425c95f51883)

```nim
func mm_andnot_si128(a, b: M128i): M128i {.importc: "_mm_andnot_si128".}
```

## func mm\_avg\_epu16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L261) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b3d351b2986b)

```nim
func mm_avg_epu16(a, b: M128i): M128i {.importc: "_mm_avg_epu16".}
```

## func mm\_avg\_epu8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L263) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9518f8d9ce70)

```nim
func mm_avg_epu8(a, b: M128i): M128i {.importc: "_mm_avg_epu8".}
```

## func mm\_bslli\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L265) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e19782e44a1f)

```nim
func mm_bslli_si128(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_bslli_si128".}
```

## func mm\_bsrli\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L267) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-528a17aebb37)

```nim
func mm_bsrli_si128(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_bsrli_si128".}
```

## func mm\_castpd\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L269) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a8e8b5bcba0c)

```nim
func mm_castpd_ps(a: M128d): M128 {.importc: "_mm_castpd_ps".}
```

## func mm\_castpd\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L271) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5f4e48c37e53)

```nim
func mm_castpd_si128(a: M128d): M128i {.importc: "_mm_castpd_si128".}
```

## func mm\_castps\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L273) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2f7c6e120a6a)

```nim
func mm_castps_pd(a: M128): M128d {.importc: "_mm_castps_pd".}
```

## func mm\_castps\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L275) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-309478ee53c6)

```nim
func mm_castps_si128(a: M128): M128i {.importc: "_mm_castps_si128".}
```

## func mm\_castsi128\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L277) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6fb46ac2bc34)

```nim
func mm_castsi128_pd(a: M128i): M128d {.importc: "_mm_castsi128_pd".}
```

## func mm\_castsi128\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L279) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3c83281016ac)

```nim
func mm_castsi128_ps(a: M128i): M128 {.importc: "_mm_castsi128_ps".}
```

## func mm\_cmpeq\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L281) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-aea190c5c2ac)

```nim
func mm_cmpeq_epi16(a, b: M128i): M128i {.importc: "_mm_cmpeq_epi16".}
```

## func mm\_cmpeq\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L283) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e4a878ded4a0)

```nim
func mm_cmpeq_epi32(a, b: M128i): M128i {.importc: "_mm_cmpeq_epi32".}
```

## func mm\_cmpeq\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L285) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c6171e66c795)

```nim
func mm_cmpeq_epi8(a, b: M128i): M128i {.importc: "_mm_cmpeq_epi8".}
```

## func mm\_cmpeq\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L287) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-07c593217bde)

```nim
func mm_cmpeq_pd(a, b: M128d): M128d {.importc: "_mm_cmpeq_pd".}
```

## func mm\_cmpeq\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L289) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-67135e41d2ac)

```nim
func mm_cmpeq_sd(a, b: M128d): M128d {.importc: "_mm_cmpeq_sd".}
```

## func mm\_cmpge\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L291) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4a3f607e5552)

```nim
func mm_cmpge_pd(a, b: M128d): M128d {.importc: "_mm_cmpge_pd".}
```

## func mm\_cmpge\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L293) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5cb6b228117f)

```nim
func mm_cmpge_sd(a, b: M128d): M128d {.importc: "_mm_cmpge_sd".}
```

## func mm\_cmpgt\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L295) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-394242ea5e1c)

```nim
func mm_cmpgt_epi16(a, b: M128i): M128i {.importc: "_mm_cmpgt_epi16".}
```

## func mm\_cmpgt\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L297) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-79c35d9460a7)

```nim
func mm_cmpgt_epi32(a, b: M128i): M128i {.importc: "_mm_cmpgt_epi32".}
```

## func mm\_cmpgt\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L299) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bdfea5d1db6c)

```nim
func mm_cmpgt_epi8(a, b: M128i): M128i {.importc: "_mm_cmpgt_epi8".}
```

## func mm\_cmpgt\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L301) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8b468fa58e2d)

```nim
func mm_cmpgt_pd(a, b: M128d): M128d {.importc: "_mm_cmpgt_pd".}
```

## func mm\_cmpgt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L303) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d1edd6c1058c)

```nim
func mm_cmpgt_sd(a, b: M128d): M128d {.importc: "_mm_cmpgt_sd".}
```

## func mm\_cmple\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L305) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c5c164d2db61)

```nim
func mm_cmple_pd(a, b: M128d): M128d {.importc: "_mm_cmple_pd".}
```

## func mm\_cmple\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L307) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7b4a725c9d13)

```nim
func mm_cmple_sd(a, b: M128d): M128d {.importc: "_mm_cmple_sd".}
```

## func mm\_cmplt\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L309) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d90796a463f6)

```nim
func mm_cmplt_epi16(a, b: M128i): M128i {.importc: "_mm_cmplt_epi16".}
```

## func mm\_cmplt\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L311) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e990bd86b93d)

```nim
func mm_cmplt_epi32(a, b: M128i): M128i {.importc: "_mm_cmplt_epi32".}
```

## func mm\_cmplt\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L313) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ee87820378d1)

```nim
func mm_cmplt_epi8(a, b: M128i): M128i {.importc: "_mm_cmplt_epi8".}
```

## func mm\_cmplt\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L315) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7bce64d19e87)

```nim
func mm_cmplt_pd(a, b: M128d): M128d {.importc: "_mm_cmplt_pd".}
```

## func mm\_cmplt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L317) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-85d2d5fcc59c)

```nim
func mm_cmplt_sd(a, b: M128d): M128d {.importc: "_mm_cmplt_sd".}
```

## func mm\_cmpneq\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L319) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e11e8ea14466)

```nim
func mm_cmpneq_pd(a, b: M128d): M128d {.importc: "_mm_cmpneq_pd".}
```

## func mm\_cmpneq\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L321) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c43232ae3430)

```nim
func mm_cmpneq_sd(a, b: M128d): M128d {.importc: "_mm_cmpneq_sd".}
```

## func mm\_cmpnge\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L323) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c84f95ef32f7)

```nim
func mm_cmpnge_pd(a, b: M128d): M128d {.importc: "_mm_cmpnge_pd".}
```

## func mm\_cmpnge\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L325) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fdee40ea778c)

```nim
func mm_cmpnge_sd(a, b: M128d): M128d {.importc: "_mm_cmpnge_sd".}
```

## func mm\_cmpngt\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L327) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3562130dbb18)

```nim
func mm_cmpngt_pd(a, b: M128d): M128d {.importc: "_mm_cmpngt_pd".}
```

## func mm\_cmpngt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L329) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f41bb2529138)

```nim
func mm_cmpngt_sd(a, b: M128d): M128d {.importc: "_mm_cmpngt_sd".}
```

## func mm\_cmpnle\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L331) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-94bac25552ae)

```nim
func mm_cmpnle_pd(a, b: M128d): M128d {.importc: "_mm_cmpnle_pd".}
```

## func mm\_cmpnle\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L333) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-68bafd9bdcd7)

```nim
func mm_cmpnle_sd(a, b: M128d): M128d {.importc: "_mm_cmpnle_sd".}
```

## func mm\_cmpnlt\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L335) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9cbe2eabddfe)

```nim
func mm_cmpnlt_pd(a, b: M128d): M128d {.importc: "_mm_cmpnlt_pd".}
```

## func mm\_cmpnlt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L337) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c85ea89a0e80)

```nim
func mm_cmpnlt_sd(a, b: M128d): M128d {.importc: "_mm_cmpnlt_sd".}
```

## func mm\_cmpord\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L339) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6577dd341fd6)

```nim
func mm_cmpord_pd(a, b: M128d): M128d {.importc: "_mm_cmpord_pd".}
```

## func mm\_cmpord\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L341) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8e044833309b)

```nim
func mm_cmpord_sd(a, b: M128d): M128d {.importc: "_mm_cmpord_sd".}
```

## func mm\_cmpunord\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L343) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-222d27933509)

```nim
func mm_cmpunord_pd(a, b: M128d): M128d {.importc: "_mm_cmpunord_pd".}
```

## func mm\_cmpunord\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L345) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fcd063c39cef)

```nim
func mm_cmpunord_sd(a, b: M128d): M128d {.importc: "_mm_cmpunord_sd".}
```

## func mm\_comieq\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L347) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-08a275cd4db5)

```nim
func mm_comieq_sd(a, b: M128d): int32 {.importc: "_mm_comieq_sd".}
```

## func mm\_comige\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L349) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8c32d6c68415)

```nim
func mm_comige_sd(a, b: M128d): int32 {.importc: "_mm_comige_sd".}
```

## func mm\_comigt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L351) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-cd668a325311)

```nim
func mm_comigt_sd(a, b: M128d): int32 {.importc: "_mm_comigt_sd".}
```

## func mm\_comile\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L353) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1bc7d9594b02)

```nim
func mm_comile_sd(a, b: M128d): int32 {.importc: "_mm_comile_sd".}
```

## func mm\_comilt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L355) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6a76039a14ee)

```nim
func mm_comilt_sd(a, b: M128d): int32 {.importc: "_mm_comilt_sd".}
```

## func mm\_comineq\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L357) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f6c6ec64fe9f)

```nim
func mm_comineq_sd(a, b: M128d): int32 {.importc: "_mm_comineq_sd".}
```

## func mm\_cvtepi32\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L359) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-04e92fe77c74)

```nim
func mm_cvtepi32_pd(a: M128i): M128d {.importc: "_mm_cvtepi32_pd".}
```

## func mm\_cvtepi32\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L361) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2a79595d07fa)

```nim
func mm_cvtepi32_ps(a: M128i): M128 {.importc: "_mm_cvtepi32_ps".}
```

## func mm\_cvtpd\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L363) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fbbe78a126f3)

```nim
func mm_cvtpd_epi32(a: M128d): M128i {.importc: "_mm_cvtpd_epi32".}
```

## func mm\_cvtpd\_ps

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L365) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-84e3133f8210)

```nim
func mm_cvtpd_ps(a: M128d): M128 {.importc: "_mm_cvtpd_ps".}
```

## func mm\_cvtps\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L367) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-49ec94d23f72)

```nim
func mm_cvtps_epi32(a: M128): M128i {.importc: "_mm_cvtps_epi32".}
```

## func mm\_cvtps\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L369) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4b9d625a5284)

```nim
func mm_cvtps_pd(a: M128): M128d {.importc: "_mm_cvtps_pd".}
```

## func mm\_cvtsd\_f64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L371) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-cc5075005ad8)

```nim
func mm_cvtsd_f64(a: M128d): float64 {.importc: "_mm_cvtsd_f64".}
```

## func mm\_cvtsd\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L373) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0f9813d73268)

```nim
func mm_cvtsd_si32(a: M128d): int32 {.importc: "_mm_cvtsd_si32".}
```

## func mm\_cvtsd\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L375) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0ae98e7eb45c)

```nim
func mm_cvtsd_si64(a: M128d): int64 {.importc: "_mm_cvtsd_si64".}
```

## func mm\_cvtsd\_si64x

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L377) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c0e330a39827)

```nim
func mm_cvtsd_si64x(a: M128d): int64 {.importc: "_mm_cvtsd_si64x".}
```

## func mm\_cvtsd\_ss

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L379) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c2ea0290bf2d)

```nim
func mm_cvtsd_ss(a, b: M128d): M128 {.importc: "_mm_cvtsd_ss".}
```

## func mm\_cvtsi128\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L381) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4e1b586c835a)

```nim
func mm_cvtsi128_si32(a: M128i): int32 {.importc: "_mm_cvtsi128_si32".}
```

## func mm\_cvtsi128\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L383) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f11df613532c)

```nim
func mm_cvtsi128_si64(a: M128i): int64 {.importc: "_mm_cvtsi128_si64".}
```

## func mm\_cvtsi128\_si64x

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L385) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6217b01fd244)

```nim
func mm_cvtsi128_si64x(a: M128i): int64 {.importc: "_mm_cvtsi128_si64x".}
```

## func mm\_cvtsi32\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L387) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d1cb994b3a9f)

```nim
func mm_cvtsi32_sd(a: M128d, b: int32): M128d {.importc: "_mm_cvtsi32_sd".}
```

## func mm\_cvtsi32\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L389) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b70210d2c466)

```nim
func mm_cvtsi32_si128(a: int32 | uint32): M128i {.importc: "_mm_cvtsi32_si128".}
```

## func mm\_cvtsi64\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L391) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-176d35d6c5ee)

```nim
func mm_cvtsi64_sd(a: M128d, b: int64): M128d {.importc: "_mm_cvtsi64_sd".}
```

## func mm\_cvtsi64\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L393) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bb6e8b6fd24d)

```nim
func mm_cvtsi64_si128(a: int64 | uint64): M128i {.importc: "_mm_cvtsi64_si128".}
```

## func mm\_cvtsi64x\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L395) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1b0904104b19)

```nim
func mm_cvtsi64x_sd(a: M128d, b: int64): M128d {.importc: "_mm_cvtsi64x_sd".}
```

## func mm\_cvtsi64x\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L397) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4db47cd2b17a)

```nim
func mm_cvtsi64x_si128(a: int64 | uint64): M128i {.importc: "_mm_cvtsi64x_si128".}
```

## func mm\_cvtss\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L399) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6a9908e47564)

```nim
func mm_cvtss_sd(a, b: M128): M128d {.importc: "_mm_cvtss_sd".}
```

## func mm\_cvttpd\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L401) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a5a2dca0dedf)

```nim
func mm_cvttpd_epi32(a: M128d): M128i {.importc: "_mm_cvttpd_epi32".}
```

## func mm\_cvttps\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L403) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-082fc1c82f5b)

```nim
func mm_cvttps_epi32(a: M128): M128i {.importc: "_mm_cvttps_epi32".}
```

## func mm\_cvttsd\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L405) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a37d2ea3b0f0)

```nim
func mm_cvttsd_si32(a: M128d): int32 {.importc: "_mm_cvttsd_si32".}
```

## func mm\_cvttsd\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L407) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2aed2e59688b)

```nim
func mm_cvttsd_si64(a: M128d): int64 {.importc: "_mm_cvttsd_si64".}
```

## func mm\_cvttsd\_si64x

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L409) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ac42f479754e)

```nim
func mm_cvttsd_si64x(a: M128d): int64 {.importc: "_mm_cvttsd_si64x".}
```

## func mm\_div\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L411) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-df87df872a95)

```nim
func mm_div_pd(a, b: M128d): M128d {.importc: "_mm_div_pd".}
```

## func mm\_div\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L413) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d15ea49ea469)

```nim
func mm_div_sd(a, b: M128): M128 {.importc: "_mm_div_sd".}
```

## func mm\_extract\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L415) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1b45828f57fd)

```nim
func mm_extract_epi16(a: M128i, imm8: int32 | uint32): int32 {.importc: "_mm_extract_epi16".}
```

## func mm\_insert\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L417) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-845e5499d628)

```nim
func mm_insert_epi16(a: M128i, i, imm8: int32 | uint32): M128i {.importc: "_mm_insert_epi16".}
```

## func mm\_load\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L419) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a2633b289ff4)

```nim
func mm_load_pd(p: pointer): M128d {.importc: "_mm_load_pd".}
```

## func mm\_load\_pd1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L421) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b4485b02db74)

```nim
func mm_load_pd1(p: pointer): M128d {.importc: "_mm_load_pd1".}
```

## func mm\_load\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L423) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b03e252f367a)

```nim
func mm_load_sd(p: pointer): M128d {.importc: "_mm_load_sd".}
```

## template mm\_load\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L427) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-351e38a008db)

```nim
template mm_load_si128(p: pointer): M128i
```

## func mm\_load1\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L430) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6bec0ad058c5)

```nim
func mm_load1_pd(p: pointer): M128d {.importc: "_mm_load1_pd".}
```

## func mm\_loadh\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L432) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bb3bf3f6447d)

```nim
func mm_loadh_pd(a: M128d, p: pointer): M128d {.importc: "_mm_loadh_pd".}
```

## template mm\_loadl\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L436) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9e85d75a3b29)

```nim
template mm_loadl_epi64(p: pointer): M128i
```

## func mm\_loadl\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L439) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7c9bab5565b2)

```nim
func mm_loadl_pd(a: M128d, p: pointer): M128i {.importc: "_mm_loadl_pd".}
```

## func mm\_loadl\_pi

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L441) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2b2901c0a9aa)

```nim
func mm_loadl_pi(a: M128, p: pointer): M128 {.importc: "_mm_loadl_pi".}
```

## func mm\_loadr\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L443) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0f8a4cccee95)

```nim
func mm_loadr_pd(p: pointer): M128d {.importc: "_mm_loadr_pd".}
```

## func mm\_loadu\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L445) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5eb50eb7f075)

```nim
func mm_loadu_pd(p: pointer): M128d {.importc: "_mm_loadu_pd".}
```

## template mm\_loadu\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L449) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d716c0c058bd)

```nim
template mm_loadu_si128(p: pointer): M128i
```

## func mm\_loadu\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L452) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-3c3fdd6dd20a)

```nim
func mm_loadu_si32(p: pointer): M128i {.importc: "_mm_loadu_si32".}
```

## func mm\_madd\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L454) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8928965e9b06)

```nim
func mm_madd_epi16(a, b: M128i): M128i {.importc: "_mm_madd_epi16".}
```

## func mm\_maskmoveu\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L456) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4ad895181fe6)

```nim
func mm_maskmoveu_si128(a, mask: M128i, p: pointer) {.importc: "_mm_maskmoveu_si128".}
```

## func mm\_max\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L458) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a09ba0f75e03)

```nim
func mm_max_epi16(a, b: M128i): M128i {.importc: "_mm_max_epi16".}
```

## func mm\_max\_epu8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L460) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b9d64ce90ec9)

```nim
func mm_max_epu8(a, b: M128i): M128i {.importc: "_mm_max_epu8".}
```

## func mm\_max\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L462) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ba8b7212ece2)

```nim
func mm_max_pd(a, b: M128d): M128d {.importc: "_mm_max_pd".}
```

## func mm\_max\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L464) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-59b19c79ccae)

```nim
func mm_max_sd(a, b: M128d): M128d {.importc: "_mm_max_sd".}
```

## func mm\_min\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L466) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f22926842e62)

```nim
func mm_min_epi16(a, b: M128i): M128i {.importc: "_mm_min_epi16".}
```

## func mm\_min\_epu8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L468) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5572eae29c7d)

```nim
func mm_min_epu8(a, b: M128i): M128i {.importc: "_mm_min_epu8".}
```

## func mm\_min\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L470) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c7c1cb7b281b)

```nim
func mm_min_pd(a, b: M128d): M128d {.importc: "_mm_min_pd".}
```

## func mm\_min\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L472) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1ec4b07295e9)

```nim
func mm_min_sd(a, b: M128d): M128d {.importc: "_mm_min_sd".}
```

## func mm\_move\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L474) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-673f93f0a9e6)

```nim
func mm_move_epi64(a: M128i): M128i {.importc: "_mm_move_epi64".}
```

## func mm\_move\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L476) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-254accb09e53)

```nim
func mm_move_sd(a, b: M128d): M128d {.importc: "_mm_move_sd".}
```

## func mm\_movemask\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L478) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-39182d42324e)

```nim
func mm_movemask_epi8(a: M128i): int32 {.importc: "_mm_movemask_epi8".}
```

## func mm\_movemask\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L480) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b810b290f30a)

```nim
func mm_movemask_pd(a: M128d): int32 {.importc: "_mm_movemask_pd".}
```

## func mm\_mul\_epu32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L482) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-861ecee3d183)

```nim
func mm_mul_epu32(a, b: M128i): M128i {.importc: "_mm_mul_epu32".}
```

## func mm\_mul\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L484) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-00554a347f39)

```nim
func mm_mul_pd(a, b: M128d): M128d {.importc: "_mm_mul_pd".}
```

## func mm\_mul\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L486) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4540d9f4f38e)

```nim
func mm_mul_sd(a, b: M128d): M128d {.importc: "_mm_mul_sd".}
```

## func mm\_mulhi\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L488) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-95b434c2e8a6)

```nim
func mm_mulhi_epi16(a, b: M128i): M128i {.importc: "_mm_mulhi_epi16".}
```

## func mm\_mulhi\_epu16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L490) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c2d4d9518633)

```nim
func mm_mulhi_epu16(a, b: M128i): M128i {.importc: "_mm_mulhi_epu16".}
```

## func mm\_mullo\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L492) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-040ab74e68ac)

```nim
func mm_mullo_epi16(a, b: M128i): M128i {.importc: "_mm_mullo_epi16".}
```

## func mm\_or\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L494) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-45cd67276ba9)

```nim
func mm_or_pd(a, b: M128d): M128d {.importc: "_mm_or_pd".}
```

## func mm\_or\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L496) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-95b1eee0d4f4)

```nim
func mm_or_si128(a, b: M128i): M128i {.importc: "_mm_or_si128".}
```

## func mm\_packs\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L498) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-1bf86eeadc15)

```nim
func mm_packs_epi16(a, b: M128i): M128i {.importc: "_mm_packs_epi16".}
```

## func mm\_packs\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L500) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e819d502b116)

```nim
func mm_packs_epi32(a, b: M128i): M128i {.importc: "_mm_packs_epi32".}
```

## func mm\_packus\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L502) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0f9eb33f8ed9)

```nim
func mm_packus_epi16(a, b: M128i): M128i {.importc: "_mm_packus_epi16".}
```

## func mm\_sad\_epu8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L504) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0077287f03c2)

```nim
func mm_sad_epu8(a, b: M128i): M128i {.importc: "_mm_sad_epu8".}
```

## func mm\_set\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L506) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6dc91f666a84)

```nim
func mm_set_epi16(a, b, c, d, e, f, g, h: int16): M128i {.importc: "_mm_set_epi16".}
```

## func mm\_set\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L508) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e85f97ff9996)

```nim
func mm_set_epi32(a, b, c, d: int32 | uint32): M128i {.importc: "_mm_set_epi32".}
```

## func mm\_set\_epi64x

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L510) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-95c4260c2b77)

```nim
func mm_set_epi64x(a, b: int64 | uint64): M128i {.importc: "_mm_set_epi64x".}
```

## func mm\_set\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L512) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a1fb5063c135)

```nim
func mm_set_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8 | char): M128i {.importc: "_mm_set_epi8".}
```

## func mm\_set\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L514) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7262a2305cb9)

```nim
func mm_set_pd(a, b: float64): M128d {.importc: "_mm_set_pd".}
```

## func mm\_set\_pd1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L516) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5d3db22eeb9c)

```nim
func mm_set_pd1(a: float64): M128d {.importc: "_mm_set_pd1".}
```

## func mm\_set\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L518) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-092f022636cc)

```nim
func mm_set_sd(a: float64): M128d {.importc: "_mm_set_sd".}
```

## func mm\_set1\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L520) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5900ee6757b5)

```nim
func mm_set1_epi16(a: int16 | uint16): M128i {.importc: "_mm_set1_epi16".}
```

## func mm\_set1\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L522) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8fcb347cb5f4)

```nim
func mm_set1_epi32(a: int32 | uint32): M128i {.importc: "_mm_set1_epi32".}
```

## func mm\_set1\_epi64x

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L524) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ab8f157fab6c)

```nim
func mm_set1_epi64x(a: int64 | uint64): M128i {.importc: "_mm_set1_epi64x".}
```

## func mm\_set1\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L526) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2cd7122eb537)

```nim
func mm_set1_epi8(a: int8 | uint8 | char): M128i {.importc: "_mm_set1_epi8".}
```

## func mm\_set1\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L528) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-a7c0b7895459)

```nim
func mm_set1_pd(a: float64): M128d {.importc: "_mm_set1_pd".}
```

## func mm\_setr\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L530) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-785a1dd4a54c)

```nim
func mm_setr_epi16(a, b, c, d, e, f, g, h: int16): M128i {.importc: "_mm_setr_epi16".}
```

## func mm\_setr\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L532) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-dcf8805492a4)

```nim
func mm_setr_epi32(a, b, c, d: int32 | uint32): M128i {.importc: "_mm_setr_epi32".}
```

## func mm\_setr\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L534) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e1f1c4c50ce0)

```nim
func mm_setr_epi8(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p: int8 | uint8 | char): M128i {.importc: "_mm_setr_epi8".}
```

## func mm\_setr\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L536) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6dfd075723d9)

```nim
func mm_setr_pd(a, b: float64): M128d {.importc: "_mm_setr_pd".}
```

## func mm\_setzero\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L538) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-17488a78e988)

```nim
func mm_setzero_pd(): M128d {.importc: "_mm_setzero_pd".}
```

## func mm\_setzero\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L540) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9ee6fccb21c2)

```nim
func mm_setzero_si128(): M128i {.importc: "_mm_setzero_si128".}
```

## func mm\_shuffle\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L542) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-15ccd424521f)

```nim
func mm_shuffle_epi32(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_shuffle_epi32".}
```

## func mm\_shuffle\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L544) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-6d30a8a8b751)

```nim
func mm_shuffle_pd(a, b: M128d, imm8: int32 | uint32): M128d {.importc: "_mm_shuffle_pd".}
```

## func mm\_shufflehi\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L546) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-09ec83e5c22d)

```nim
func mm_shufflehi_epi16(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_shufflehi_epi16".}
```

## func mm\_shufflelo\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L548) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2289ed57d284)

```nim
func mm_shufflelo_epi16(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_shufflelo_epi16".}
```

## func mm\_sll\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L550) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4758e94de27c)

```nim
func mm_sll_epi16(a, count: M128i): M128i {.importc: "_mm_sll_epi16".}
```

## func mm\_sll\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L552) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e32985e49d66)

```nim
func mm_sll_epi32(a, count: M128i): M128i {.importc: "_mm_sll_epi32".}
```

## func mm\_sll\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L554) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-8adeba0ec2f1)

```nim
func mm_sll_epi64(a, count: M128i): M128i {.importc: "_mm_sll_epi64".}
```

## func mm\_slli\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L556) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4a742c35be95)

```nim
func mm_slli_epi16(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_slli_epi16".}
```

## func mm\_slli\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L558) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fe8a9e6f4d04)

```nim
func mm_slli_epi32(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_slli_epi32".}
```

## func mm\_slli\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L560) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-48e58c724427)

```nim
func mm_slli_epi64(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_slli_epi64".}
```

## func mm\_slli\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L562) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b612e618427e)

```nim
func mm_slli_si128(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_slli_si128".}
```

## func mm\_sqrt\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L564) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-401cf09a3883)

```nim
func mm_sqrt_pd(a: M128d): M128d {.importc: "_mm_sqrt_pd".}
```

## func mm\_sqrt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L566) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-766008f907a0)

```nim
func mm_sqrt_sd(a, b: M128d): M128d {.importc: "_mm_sqrt_sd".}
```

## func mm\_sra\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L568) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-25a0988dd4d9)

```nim
func mm_sra_epi16(a, count: M128i): M128i {.importc: "_mm_sra_epi16".}
```

## func mm\_sra\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L570) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-890b2e173cc1)

```nim
func mm_sra_epi32(a, count: M128i): M128i {.importc: "_mm_sra_epi32".}
```

## func mm\_srai\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L572) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5b4d13667d9e)

```nim
func mm_srai_epi16(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_srai_epi16".}
```

## func mm\_srai\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L574) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9661b53c0b03)

```nim
func mm_srai_epi32(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_srai_epi32".}
```

## func mm\_srl\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L576) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4a03d6e09d1f)

```nim
func mm_srl_epi16(a, count: M128i): M128i {.importc: "_mm_srl_epi16".}
```

## func mm\_srl\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L578) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-29e483de748c)

```nim
func mm_srl_epi32(a, count: M128i): M128i {.importc: "_mm_srl_epi32".}
```

## func mm\_srl\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L580) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4ee749ef5dd7)

```nim
func mm_srl_epi64(a, count: M128i): M128i {.importc: "_mm_srl_epi64".}
```

## func mm\_srli\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L582) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b02e80b630e8)

```nim
func mm_srli_epi16(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_srli_epi16".}
```

## func mm\_srli\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L584) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-61275f0e9a9f)

```nim
func mm_srli_epi32(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_srli_epi32".}
```

## func mm\_srli\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L586) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-67e44fca17f9)

```nim
func mm_srli_epi64(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_srli_epi64".}
```

## func mm\_srli\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L588) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-f040b3e3849a)

```nim
func mm_srli_si128(a: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_srli_si128".}
```

## func mm\_store\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L590) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ffe066f8f8a9)

```nim
func mm_store_pd(p: pointer, a: M128d) {.importc: "_mm_store_pd".}
```

## func mm\_store\_pd1

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L592) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-740866a4a3dd)

```nim
func mm_store_pd1(p: pointer, a: M128d) {.importc: "_mm_store_pd1".}
```

## func mm\_store\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L594) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e65b2886e0d6)

```nim
func mm_store_sd(p: pointer, a: M128d) {.importc: "_mm_store_sd".}
```

## func mm\_store\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L596) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-df31b31fe7ac)

```nim
func mm_store_si128(p: pointer, a: M128i) {.importc: "_mm_store_si128".}
```

## func mm\_store1\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L598) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e62768448313)

```nim
func mm_store1_pd(p: pointer, a: M128d) {.importc: "_mm_store1_pd".}
```

## func mm\_storeh\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L600) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-db6d3ea94709)

```nim
func mm_storeh_pd(p: pointer, a: M128d) {.importc: "_mm_storeh_pd".}
```

## func mm\_storel\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L602) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-00c6e983331a)

```nim
func mm_storel_epi64(p: pointer, a: M128i) {.importc: "_mm_storel_epi64".}
```

## func mm\_storel\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L604) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-53c0a59d5ab5)

```nim
func mm_storel_pd(p: pointer, a: M128d) {.importc: "_mm_storel_pd".}
```

## func mm\_storer\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L606) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-634b69b29029)

```nim
func mm_storer_pd(p: pointer, a: M128d) {.importc: "_mm_storer_pd".}
```

## func mm\_storeu\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L608) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-553eccdf0004)

```nim
func mm_storeu_pd(p: pointer, a: M128d) {.importc: "_mm_storeu_pd".}
```

## template mm\_storeu\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L612) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5d6e57c0af88)

```nim
template mm_storeu_si128(p: pointer, a: M128i)
```

## func mm\_storeu\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L615) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2c8e29587409)

```nim
func mm_storeu_si32(p: pointer, a: M128i) {.importc: "_mm_storeu_si32".}
```

## func mm\_stream\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L617) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-7ecd57a34be9)

```nim
func mm_stream_pd(p: pointer, a: M128d) {.importc: "_mm_stream_pd".}
```

## func mm\_stream\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L619) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-20ff6d24575a)

```nim
func mm_stream_si128(p: pointer, a: M128i) {.importc: "_mm_stream_si128".}
```

## func mm\_stream\_si32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L621) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b221cb65be58)

```nim
func mm_stream_si32(p: pointer, a: int32 | uint32) {.importc: "_mm_stream_si32".}
```

## func mm\_stream\_si64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L623) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-ed2ed647a6ee)

```nim
func mm_stream_si64(p: pointer, a: int64 | uint64) {.importc: "_mm_stream_si64".}
```

## func mm\_sub\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L625) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fc6994fe06d5)

```nim
func mm_sub_epi16(a, b: M128i): M128i {.importc: "_mm_sub_epi16".}
```

## func mm\_sub\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L627) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b786b4669477)

```nim
func mm_sub_epi32(a, b: M128i): M128i {.importc: "_mm_sub_epi32".}
```

## func mm\_sub\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L629) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-51d96efa97e1)

```nim
func mm_sub_epi64(a, b: M128i): M128i {.importc: "_mm_sub_epi64".}
```

## func mm\_sub\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L631) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-23283044f0a2)

```nim
func mm_sub_epi8(a, b: M128i): M128i {.importc: "_mm_sub_epi8".}
```

## func mm\_sub\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L633) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-4ece7201c1be)

```nim
func mm_sub_pd(a, b: M128d): M128d {.importc: "_mm_sub_pd".}
```

## func mm\_sub\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L635) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bde86a5001ac)

```nim
func mm_sub_sd(a, b: M128d): M128d {.importc: "_mm_sub_sd".}
```

## func mm\_subs\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L637) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-41a4729120e6)

```nim
func mm_subs_epi16(a, b: M128i): M128i {.importc: "_mm_subs_epi16".}
```

## func mm\_subs\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L639) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9d44e53d7eef)

```nim
func mm_subs_epi8(a, b: M128i): M128i {.importc: "_mm_subs_epi8".}
```

## func mm\_subs\_epu16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L641) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-edb27d835d1e)

```nim
func mm_subs_epu16(a, b: M128i): M128i {.importc: "_mm_subs_epu16".}
```

## func mm\_subs\_epu8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L643) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bd8df610c14f)

```nim
func mm_subs_epu8(a, b: M128i): M128i {.importc: "_mm_subs_epu8".}
```

## func mm\_ucomieq\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L645) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-43b03996f697)

```nim
func mm_ucomieq_sd(a, b: M128d): int32 {.importc: "_mm_ucomieq_sd".}
```

## func mm\_ucomige\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L647) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-684feb9a1ed5)

```nim
func mm_ucomige_sd(a, b: M128d): int32 {.importc: "_mm_ucomige_sd".}
```

## func mm\_ucomigt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L649) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-65c0cfe1f58d)

```nim
func mm_ucomigt_sd(a, b: M128d): int32 {.importc: "_mm_ucomigt_sd".}
```

## func mm\_ucomile\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L651) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e2dbdaa8f209)

```nim
func mm_ucomile_sd(a, b: M128d): int32 {.importc: "_mm_ucomile_sd".}
```

## func mm\_ucomilt\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L653) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0bca664e25a1)

```nim
func mm_ucomilt_sd(a, b: M128d): int32 {.importc: "_mm_ucomilt_sd".}
```

## func mm\_ucomineq\_sd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L655) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-9490960d6f09)

```nim
func mm_ucomineq_sd(a, b: M128d): int32 {.importc: "_mm_ucomineq_sd".}
```

## func mm\_undefined\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L657) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-810bfedefb6c)

```nim
func mm_undefined_pd(): M128d {.importc: "_mm_undefined_pd".}
```

## func mm\_undefined\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L659) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-96623c6aca9d)

```nim
func mm_undefined_si128(): M128i {.importc: "_mm_undefined_si128".}
```

## func mm\_unpackhi\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L661) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-b0dcc65b7a8a)

```nim
func mm_unpackhi_epi16(a, b: M128i): M128i {.importc: "_mm_unpackhi_epi16".}
```

## func mm\_unpackhi\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L663) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-bb770e9198aa)

```nim
func mm_unpackhi_epi32(a, b: M128i): M128i {.importc: "_mm_unpackhi_epi32".}
```

## func mm\_unpackhi\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L665) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-fe4365030561)

```nim
func mm_unpackhi_epi64(a, b: M128i): M128i {.importc: "_mm_unpackhi_epi64".}
```

## func mm\_unpackhi\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L667) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-76b1f988e78c)

```nim
func mm_unpackhi_epi8(a, b: M128i): M128i {.importc: "_mm_unpackhi_epi8".}
```

## func mm\_unpackhi\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L669) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-38db7918be82)

```nim
func mm_unpackhi_pd(a, b: M128d): M128d {.importc: "_mm_unpackhi_pd".}
```

## func mm\_unpacklo\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L671) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-0cd4fed02792)

```nim
func mm_unpacklo_epi16(a, b: M128i): M128i {.importc: "_mm_unpacklo_epi16".}
```

## func mm\_unpacklo\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L673) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-c14d03572abd)

```nim
func mm_unpacklo_epi32(a, b: M128i): M128i {.importc: "_mm_unpacklo_epi32".}
```

## func mm\_unpacklo\_epi64

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L675) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-e1f823ef205c)

```nim
func mm_unpacklo_epi64(a, b: M128i): M128i {.importc: "_mm_unpacklo_epi64".}
```

## func mm\_unpacklo\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L677) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-346acec8bdda)

```nim
func mm_unpacklo_epi8(a, b: M128i): M128i {.importc: "_mm_unpacklo_epi8".}
```

## func mm\_unpacklo\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L679) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-88a7c2ea2b0e)

```nim
func mm_unpacklo_pd(a, b: M128d): M128d {.importc: "_mm_unpacklo_pd".}
```

## func mm\_xor\_pd

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L681) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-5f17845c399c)

```nim
func mm_xor_pd(a, b: M128d): M128d {.importc: "_mm_xor_pd".}
```

## func mm\_xor\_si128

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L683) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-d7b9db3bca4c)

```nim
func mm_xor_si128(a, b: M128i): M128i {.importc: "_mm_xor_si128".}
```

## func mm\_storel\_pi

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/sse2.nim#L685) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-bfa34aa98f03.html#s-2176f7167f6c)

```nim
func mm_storel_pi(p: pointer, a: M128) {.importc: "_mm_storel_pi".}
```
