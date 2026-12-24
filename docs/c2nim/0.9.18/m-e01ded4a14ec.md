# testsuite/results/systest — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template interrupts

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-f555552bba5a)

```nim
template interrupts(): untyped
```

## const CV\_LOAD\_IMAGE\_UNCHANGED

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L12) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-5392ebb36b32)

```nim
const CV_LOAD_IMAGE_UNCHANGED = -1
```

```text
8bit, gray
```

## const CV\_LOAD\_IMAGE\_GRAYSCALE

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L13) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-f8e986ebf0ee)

```nim
const CV_LOAD_IMAGE_GRAYSCALE = 0
```

```text
?, color
```

## const CV\_LOAD\_IMAGE\_COLOR

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L14) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-8461b70cbbcf)

```nim
const CV_LOAD_IMAGE_COLOR = 1
```

```text
any depth, ?
```

## const CV\_LOAD\_IMAGE\_ANYDEPTH

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L15) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-ca18aae78179)

```nim
const CV_LOAD_IMAGE_ANYDEPTH = 2
```

```text
?, any color
```

## const CV\_LOAD\_IMAGE\_ANYCOLOR

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L16) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-5be6e9fc09cd)

```nim
const CV_LOAD_IMAGE_ANYCOLOR = 4
```

## type callback\_t

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L19) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-a3929e1fe304)

```nim
type callback_t = proc (rc: cint)
```

## type callback2

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L20) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-48daa9f2e6ad)

```nim
type callback2 = proc (rc: cint; L: clong; buffer: cstring): cstring
```

## proc aw\_callback\_set

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L22) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-3b52a6207096)

```nim
proc aw_callback_set(c: AW_CALLBACK; callback: callback_t): cint
```

## proc aw\_instance\_callback\_set

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L23) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-c1b12f12daf3)

```nim
proc aw_instance_callback_set(c: AW_CALLBACK; callback: callback_t): cint
```

## var wawa

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L24) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-4ef4031a83f2)

```nim
var wawa: culong
```

## type uint16

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L29) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-64bff6dbf71e)

```nim
type uint16 = cu__int16
```

## template MAX

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L31) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-6fb8c152dbdc)

```nim
template MAX(x, y: untyped): untyped
```

## const AW\_BUILD

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L35) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-d0db936eeb37)

```nim
const AW_BUILD = 85
```

## const AW\_MAX\_AVCHANGE\_PER\_SECOND

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L36) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-f4db6effc039)

```nim
const AW_MAX_AVCHANGE_PER_SECOND = 10
```

## var uiVar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L48) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-cf5beb2f9b33)

```nim
var uiVar: cint
```

## type ElementDeclHandler

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L54) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-cb6837907e21)

```nim
type ElementDeclHandler = proc (userData: pointer; name: ptr Char; model: ptr Content) {.
```

## var x

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L57) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-cb3e823fb7ff)

```nim
var x: pointer
```

## proc fn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L59) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-f6c4981e230b)

```nim
proc fn(): pointer
```

## var fn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L60) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-26e494688780)

```nim
var fn: proc ()
```

## var fn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L62) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-aff72421cfa6)

```nim
var fn: proc (): pointer
```

## var fn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L64) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-ed7a769931a6)

```nim
var fn: proc (a1: pointer): pointer
```

## type cjpeg\_source\_ptr

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L71) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-e77383b1f7f7)

```nim
type cjpeg_source_ptr = ptr cjpeg_source_struct
```

## type cjpeg\_source\_struct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L72) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-e299f3828a93)

```nim
type cjpeg_source_struct {.bycopy.} = object
  start_input*: proc (cinfo: j_compress_ptr; sinfo: cjpeg_source_ptr)
  get_pixel_rows*: proc (cinfo: j_compress_ptr; sinfo: cjpeg_source_ptr): JDIMENSION
  finish_input*: proc (cinfo: j_compress_ptr; sinfo: cjpeg_source_ptr)
  input_file*: ptr FILE
  buffer*: JSAMPARRAY
  buffer_height*: JDIMENSION
```

## type jpeg\_decompress\_struct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L84) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-bb0921e72472)

```nim
type jpeg_decompress_struct {.bycopy.} = object
  coef_bits*: ptr array[64, cint]
```

## type myunion

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L91) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-997210db6532)

```nim
type myunion {.bycopy, union.} = object
  x*: char
  y*: char
  z*: cstring
  a*: myint
  b*: myint
```

## var u

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L99) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-667373bcd4b0)

```nim
var u: myunion
```

## type mystruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L102) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-eddbdf4fe9ce)

```nim
type mystruct {.bycopy.} = object
  x*: char
  y*: char
  z*: cstring
  a*: myint
  b*: myint
```

## proc fn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L110) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-05c0d9ccfbb7)

```nim
proc fn(x: i32; y: i64): mystruct
```

## type mystruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L112) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-c19602cca7b3)

```nim
type mystruct {.bycopy.} = object
  x*: char
  y*: char
  z*: cstring
  a*: myint
  b*: myint
```

## var myvar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L121) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-bbb81bee4a5a)

```nim
var myvar: ptr mystruct = nil
```

## var myvar2

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L122) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-a7f8ecfe5a41)

```nim
var myvar2: ptr ptr mystruct = nil
```

## var varX

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L127) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-78881ccde6a9)

```nim
var varX: tuple[x: char, y: char, z: cstring, a: myint, b: myint]
```

## var varY

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L128) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-d8c1376013d6)

```nim
var varY: ptr ptr tuple[x: char, y: char, z: cstring, a: myint, b: myint]
```

## var varX

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L133) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-7bf19ebb490e)

```nim
var varX: tuple[]
```

## var varY

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L134) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-ee67b8aa4088)

```nim
var varY: ptr ptr tuple[]
```

## template MASK

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L138) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-b7447cfe3bc6)

```nim
template MASK(x: untyped): untyped
```

## template CAST1

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L141) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-2dd8983d6ce5)

```nim
template CAST1(x: untyped): untyped
```

## template CAST2

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L144) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-c73d91b51a7a)

```nim
template CAST2(x: untyped): untyped
```

## template CAST3

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L147) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-a71a4eb651de)

```nim
template CAST3(x: untyped): untyped
```

## type gchar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L151) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-6de72d5b63f8)

```nim
type gchar = char
```

## type gunsignedint

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L152) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-6b769b35fcc7)

```nim
type gunsignedint = cint
```

## type guchar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L153) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-6e60f4cb4263)

```nim
type guchar = cuchar
```

## var these

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L155) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-93428898d7b3)

```nim
var these: cint
```

## proc newPoint

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L157) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-1552a193bc67)

```nim
proc newPoint(): ptr point
```

## const a1

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L192) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-ac765f7af4e4)

```nim
const a1 = 0
```

## const a2

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L193) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-aa41e693a23f)

```nim
const a2 = 4
```

## const a3

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L194) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-aa7e381a3331)

```nim
const a3 = 5
```

## type myEnum

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L197) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-90624100b39c)

```nim
type myEnum = enum
```

## type pMyEnum

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L199) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-64d9972453b5)

```nim
type pMyEnum = ptr myEnum
```

## type myEnum

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L200) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-5869e62f1c8e)

```nim
type myEnum = enum
```

## type pMyEnum

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L202) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-0579ca4bc5bc)

```nim
type pMyEnum = ptr myEnum
```

## const MUILTILINE

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L209) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-7bd460f2eed3)

```nim
const MUILTILINE = "abcxyzdef"
```

## template MULTILINE

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L211) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-1c83dd9daadd)

```nim
template MULTILINE(x, y: untyped): void
```

## type TGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L229) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-5f15dad440b6)

```nim
type TGtkMyStruct {.bycopy.} = object
  a*: mytype
  b*: mytype
```

## type PGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L233) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-7d4d4c6efdfd)

```nim
type PGtkMyStruct = ptr TGtkMyStruct
```

## type TGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L234) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-9208308d46e3)

```nim
type TGtkMyStruct {.bycopy.} = object
  a*: mytype
  b*: mytype
```

## type PGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L238) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-481b661a9d57)

```nim
type PGtkMyStruct = ptr TGtkMyStruct
```

## proc IupConvertXYToPos

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L240) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-a1baf0ea4bea)

```nim
proc IupConvertXYToPos(ih: PIhandle; x: cint; y: cint): cint {.cdecl, importc: "IupConvertXYToPos", dynlib: iupdll.}
```

## proc f

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L250) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-d4c2d21beffe)

```nim
proc f(): cint {.cdecl, importc: "f", dynlib: iupdll.}
```

## proc g

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L251) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-46b658ff8d3b)

```nim
proc g(): cint {.cdecl, importc: "g", dynlib: iupdll.}
```

```text
does parse now!
```

## proc f

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L254) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-572292f0093c)

```nim
proc f(): cint {.cdecl, importc: "f", dynlib: iupdll.}
```

## proc g

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L255) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-e05e70ec3e95)

```nim
proc g(): cint {.cdecl, importc: "g", dynlib: iupdll.}
```

## var x

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L256) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-868806d66555)

```nim
var x {.importc: "x", dynlib: iupdll.}: ptr cint
```

## const abc

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L259) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-f9cc1ab3388f)

```nim
const abc = 34
```

## const xyz

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L260) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-263db227208f)

```nim
const xyz = 42
```

## const wuseldusel

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L261) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-c9dee4dbd20a)

```nim
const wuseldusel = "my string\nconstant"
```

## var x

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L263) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-995068549c96)

```nim
var x {.importc: "x", dynlib: iupdll.}: cstring
```

## type point

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L266) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-dad9c55a4c01)

```nim
type point {.bycopy.} = object
  x*: char
  y*: char
  z*: cstring
```

## proc printf

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L272) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-5730e07b457b)

```nim
proc printf(frmt: cstring; ptrToStrArray: ptr cstringArray; dummy: ptr cint): cstring {.
```

## proc myinlineProc

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L274) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-b19b0f41d893)

```nim
proc myinlineProc(frmt: cstring; strArray: cstringArray; dummy: ptr cint): cstring {.
```

## proc myVoidProc

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L278) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-8539bbe0fe0b)

```nim
proc myVoidProc() {.cdecl, importc: "myVoidProc", dynlib: iupdll.}
```

## proc emptyReturn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L279) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-23d3652b8db6)

```nim
proc emptyReturn() {.cdecl.}
```

## var c2nimBranch

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L284) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-45a6e5e83edd)

```nim
var c2nimBranch {.importc: "c2nimBranch", dynlib: iupdll.}: cint
```

## proc spawn

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L288) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-526f6d401c5b)

```nim
proc spawn(a1: ptr pid_t; a2: cstring; a3: ptr spawn_file_actions_t; a4: ptr spawnattr_t; a5: ptr cstring; a6: ptr cstring): cint {.cdecl, importc: "posix_spawn", dynlib: iupdll.}
```

## proc spawn\_file\_actions\_addclose

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L291) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-119de21738d6)

```nim
proc spawn_file_actions_addclose(a1: ptr spawn_file_actions_t; a2: cint): cint {.
```

## proc spawn\_file\_actions\_adddup2

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L293) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-b11050d295f1)

```nim
proc spawn_file_actions_adddup2(a1: ptr spawn_file_actions_t; a2: cint; a3: cint): cint {.
```

## proc spawn\_file\_actions\_addopen

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L295) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-61bd8bd26268)

```nim
proc spawn_file_actions_addopen(a1: ptr spawn_file_actions_t; a2: cint; a3: cstring; a4: cint; a5: mode_t): cint {.cdecl, importc: "posix_spawn_file_actions_addopen", dynlib: iupdll.}
```

## proc spawn\_file\_actions\_destroy

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L298) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-8c991f208c2c)

```nim
proc spawn_file_actions_destroy(a1: ptr spawn_file_actions_t): cint {.cdecl, importc: "posix_spawn_file_actions_destroy", dynlib: iupdll.}
```

## proc spawn\_file\_actions\_init

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L300) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-633cd26d101a)

```nim
proc spawn_file_actions_init(a1: ptr spawn_file_actions_t): cint {.cdecl, importc: "posix_spawn_file_actions_init", dynlib: iupdll.}
```

## proc spawnattr\_destroy

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L302) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-30e3f01fece1)

```nim
proc spawnattr_destroy(a1: ptr spawnattr_t): cint {.cdecl, importc: "posix_spawnattr_destroy", dynlib: iupdll.}
```

## proc spawnattr\_getsigdefault

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L304) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-eb9873f5b773)

```nim
proc spawnattr_getsigdefault(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_getsigdefault", dynlib: iupdll.}
```

## proc spawnattr\_getflags

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L306) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-0d648905a5d6)

```nim
proc spawnattr_getflags(a1: ptr spawnattr_t; a2: ptr cshort): cint {.cdecl, importc: "posix_spawnattr_getflags", dynlib: iupdll.}
```

## proc spawnattr\_getpgroup

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L308) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-c15c06959c47)

```nim
proc spawnattr_getpgroup(a1: ptr spawnattr_t; a2: ptr pid_t): cint {.cdecl, importc: "posix_spawnattr_getpgroup", dynlib: iupdll.}
```

## proc spawnattr\_getschedparam

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L310) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-78d736d797e1)

```nim
proc spawnattr_getschedparam(a1: ptr spawnattr_t; a2: ptr sched_param): cint {.cdecl, importc: "posix_spawnattr_getschedparam", dynlib: iupdll.}
```

## proc spawnattr\_getschedpolicy

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L312) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-4f16904298a4)

```nim
proc spawnattr_getschedpolicy(a1: ptr spawnattr_t; a2: ptr cint): cint {.cdecl, importc: "posix_spawnattr_getschedpolicy", dynlib: iupdll.}
```

## proc spawnattr\_getsigmask

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L314) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-e5341ba07bde)

```nim
proc spawnattr_getsigmask(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_getsigmask", dynlib: iupdll.}
```

## proc spawnattr\_init

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L316) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-4174d3869e70)

```nim
proc spawnattr_init(a1: ptr spawnattr_t): cint {.cdecl, importc: "posix_spawnattr_init", dynlib: iupdll.}
```

## proc spawnattr\_setsigdefault

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L318) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-45cdc8544c9f)

```nim
proc spawnattr_setsigdefault(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_setsigdefault", dynlib: iupdll.}
```

## proc spawnattr\_setflags

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L320) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-02ea4a6767ab)

```nim
proc spawnattr_setflags(a1: ptr spawnattr_t; a2: cshort): cint {.cdecl, importc: "posix_spawnattr_setflags", dynlib: iupdll.}
```

## proc spawnattr\_setpgroup

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L322) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-bd953eca32db)

```nim
proc spawnattr_setpgroup(a1: ptr spawnattr_t; a2: pid_t): cint {.cdecl, importc: "posix_spawnattr_setpgroup", dynlib: iupdll.}
```

## proc spawnattr\_setschedparam

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L324) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-22b04078c1d6)

```nim
proc spawnattr_setschedparam(a1: ptr spawnattr_t; a2: ptr sched_param): cint {.cdecl, importc: "posix_spawnattr_setschedparam", dynlib: iupdll.}
```

## proc spawnattr\_setschedpolicy

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L326) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-e9f456a53a15)

```nim
proc spawnattr_setschedpolicy(a1: ptr spawnattr_t; a2: cint): cint {.cdecl, importc: "posix_spawnattr_setschedpolicy", dynlib: iupdll.}
```

## proc spawnattr\_setsigmask

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L328) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-20c3c6f2856d)

```nim
proc spawnattr_setsigmask(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_setsigmask", dynlib: iupdll.}
```

## proc spawnp

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L330) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-160f1440a4ad)

```nim
proc spawnp(a1: ptr pid_t; a2: cstring; a3: ptr spawn_file_actions_t; a4: ptr spawnattr_t; a5: ptr cstring; a6: ptr cstring): cint {.cdecl, importc: "posix_spawnp", dynlib: iupdll.}
```

## type RGBType

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L334) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-c4566da40f68)

```nim
type RGBType {.bycopy.} = object
  R*: cfloat
  G*: cfloat
  B*: cfloat
```

## type HWBType

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L339) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-b9a05fcc9c6b)

```nim
type HWBType {.bycopy.} = object
  H*: cfloat
  W*: cfloat
  B*: cfloat
```

## proc RGB\_to\_HWB

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L345) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-717c4574c27a)

```nim
proc RGB_to_HWB(RGB: RGBType; HWB: ptr HWBType): ptr HWBType {.cdecl.}
```

## proc clip\_1d

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L369) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-783e4e22ca0f)

```nim
proc clip_1d(x0: ptr cint; y0: ptr cint; x1: ptr cint; y1: ptr cint; mindim: cint; maxdim: cint): cint {.cdecl.}
```

## proc gdImageBrushApply

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L420) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-1807a3b1c2f5)

```nim
proc gdImageBrushApply(im: gdImagePtr; x: cint; y: cint) {.cdecl.}
```

## proc gdImageSetPixel

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/systest.nim#L502) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-e01ded4a14ec.html#s-246692b85c0b)

```nim
proc gdImageSetPixel(im: gdImagePtr; x: cint; y: cint; color: cint) {.cdecl.}
```
