# nimsimd/ssse3 — nimsimd 1.3.2

[Version index](https://nimble.eu.org/docs/nimsimd/1.3.2/index.md) · [Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func mm\_abs\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-4edeb6e2a229)

```nim
func mm_abs_epi16(a: M128i): M128i {.importc: "_mm_abs_epi16".}
```

## func mm\_abs\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-43f93019c067)

```nim
func mm_abs_epi32(a: M128i): M128i {.importc: "_mm_abs_epi32".}
```

## func mm\_abs\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L12) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-df55aa25c09e)

```nim
func mm_abs_epi8(a: M128i): M128i {.importc: "_mm_abs_epi8".}
```

## func mm\_alignr\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-4a7d7a28ef37)

```nim
func mm_alignr_epi8(a, b: M128i, imm8: int32 | uint32): M128i {.importc: "_mm_alignr_epi8".}
```

## func mm\_hadd\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-bde4699ac4ba)

```nim
func mm_hadd_epi16(a, b: M128i): M128i {.importc: "_mm_hadd_epi16".}
```

## func mm\_hadd\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-5e511968293a)

```nim
func mm_hadd_epi32(a, b: M128i): M128i {.importc: "_mm_hadd_epi32".}
```

## func mm\_hadds\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-dbafe5e8fc39)

```nim
func mm_hadds_epi16(a, b: M128i): M128i {.importc: "_mm_hadds_epi16".}
```

## func mm\_hsub\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L22) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-201889163479)

```nim
func mm_hsub_epi16(a, b: M128i): M128i {.importc: "_mm_hsub_epi16".}
```

## func mm\_hsub\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-25090e37d737)

```nim
func mm_hsub_epi32(a, b: M128i): M128i {.importc: "_mm_hsub_epi32".}
```

## func mm\_hsubs\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-de6c20c7f4dc)

```nim
func mm_hsubs_epi16(a, b: M128i): M128i {.importc: "_mm_hsubs_epi16".}
```

## func mm\_maddubs\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-bcc2bd69d463)

```nim
func mm_maddubs_epi16(a, b: M128i): M128i {.importc: "_mm_maddubs_epi16".}
```

## func mm\_mulhrs\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L30) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-ed5d78b9b3d2)

```nim
func mm_mulhrs_epi16(a, b: M128i): M128i {.importc: "_mm_mulhrs_epi16".}
```

## func mm\_shuffle\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-f85dd0eee3b4)

```nim
func mm_shuffle_epi8(a, b: M128i): M128i {.importc: "_mm_shuffle_epi8".}
```

## func mm\_sign\_epi16

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-98bb381818db)

```nim
func mm_sign_epi16(a, b: M128i): M128i {.importc: "_mm_sign_epi16".}
```

## func mm\_sign\_epi32

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L36) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-58770f8791b2)

```nim
func mm_sign_epi32(a, b: M128i): M128i {.importc: "_mm_sign_epi32".}
```

## func mm\_sign\_epi8

[Source](https://github.com/guzba/nimsimd/blob/3f6b2668ffb0867d0bf786a658b817763e611350/src/nimsimd/ssse3.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimsimd/1.3.2/m-abb727f60ee0.html#s-b009e3de9993)

```nim
func mm_sign_epi8(a, b: M128i): M128i {.importc: "_mm_sign_epi8".}
```
