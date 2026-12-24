# testsuite/results/systest — c2nim 0.9.19

[Version index](https://nimble.eu.org/docs/c2nim/0.9.19/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template interrupts

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-f555552bba5a)

```nim
template interrupts(): untyped
```

## const CV\_LOAD\_IMAGE\_UNCHANGED

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L12) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-5392ebb36b32)

```nim
const CV_LOAD_IMAGE_UNCHANGED = -1
```

```text
8bit, gray
```

## const CV\_LOAD\_IMAGE\_GRAYSCALE

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L13) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-f8e986ebf0ee)

```nim
const CV_LOAD_IMAGE_GRAYSCALE = 0
```

```text
?, color
```

## const CV\_LOAD\_IMAGE\_COLOR

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L14) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-8461b70cbbcf)

```nim
const CV_LOAD_IMAGE_COLOR = 1
```

```text
any depth, ?
```

## const CV\_LOAD\_IMAGE\_ANYDEPTH

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L15) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-ca18aae78179)

```nim
const CV_LOAD_IMAGE_ANYDEPTH = 2
```

```text
?, any color
```

## const CV\_LOAD\_IMAGE\_ANYCOLOR

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L16) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-5be6e9fc09cd)

```nim
const CV_LOAD_IMAGE_ANYCOLOR = 4
```

## type callback\_t

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L19) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-a3929e1fe304)

```nim
type callback_t = proc (rc: cint)
```

## type callback2

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L20) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-48daa9f2e6ad)

```nim
type callback2 = proc (rc: cint; L: clong; buffer: cstring): cstring
```

## proc aw\_callback\_set

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L22) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-3b52a6207096)

```nim
proc aw_callback_set(c: AW_CALLBACK; callback: callback_t): cint
```

## proc aw\_instance\_callback\_set

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L23) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c1b12f12daf3)

```nim
proc aw_instance_callback_set(c: AW_CALLBACK; callback: callback_t): cint
```

## var wawa

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L24) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-4ef4031a83f2)

```nim
var wawa: culong
```

## type uint16

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L29) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-64bff6dbf71e)

```nim
type uint16 = cu__int16
```

## template MAX

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L31) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-6fb8c152dbdc)

```nim
template MAX(x, y: untyped): untyped
```

## const AW\_BUILD

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L35) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-d0db936eeb37)

```nim
const AW_BUILD = 85
```

## const AW\_MAX\_AVCHANGE\_PER\_SECOND

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L36) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-f4db6effc039)

```nim
const AW_MAX_AVCHANGE_PER_SECOND = 10
```

## var uiVar

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L48) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-cf5beb2f9b33)

```nim
var uiVar: cint
```

## type ElementDeclHandler

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L54) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-cb6837907e21)

```nim
type ElementDeclHandler = proc (userData: pointer; name: ptr Char; model: ptr Content) {.
```

## var x

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L57) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-cb3e823fb7ff)

```nim
var x: pointer
```

## proc fn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L59) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-f6c4981e230b)

```nim
proc fn(): pointer
```

## var fn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L60) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-26e494688780)

```nim
var fn: proc ()
```

## var fn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L62) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-aff72421cfa6)

```nim
var fn: proc (): pointer
```

## var fn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L64) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-ed7a769931a6)

```nim
var fn: proc (a1: pointer): pointer
```

## type cjpeg\_source\_ptr

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L71) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-e77383b1f7f7)

```nim
type cjpeg_source_ptr = ptr cjpeg_source_struct
```

## type cjpeg\_source\_struct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L72) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-e299f3828a93)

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

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L84) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-bb0921e72472)

```nim
type jpeg_decompress_struct {.bycopy.} = object
  coef_bits*: ptr array[64, cint]
```

## type myunion

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L91) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-997210db6532)

```nim
type myunion {.bycopy, union.} = object
  x*: char
  y*: char
  z*: cstring
  a*: myint
  b*: myint
```

## var u

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L99) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-667373bcd4b0)

```nim
var u: myunion
```

## type mystruct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L102) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-eddbdf4fe9ce)

```nim
type mystruct {.bycopy.} = object
  x*: char
  y*: char
  z*: cstring
  a*: myint
  b*: myint
```

## proc fn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L110) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-05c0d9ccfbb7)

```nim
proc fn(x: i32; y: i64): mystruct
```

## type mystruct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L112) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c19602cca7b3)

```nim
type mystruct {.bycopy.} = object
  x*: char
  y*: char
  z*: cstring
  a*: myint
  b*: myint
```

## var myvar

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L121) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-bbb81bee4a5a)

```nim
var myvar: ptr mystruct = nil
```

## var myvar2

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L122) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-a7f8ecfe5a41)

```nim
var myvar2: ptr ptr mystruct = nil
```

## var varX

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L127) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-78881ccde6a9)

```nim
var varX: tuple[x: char, y: char, z: cstring, a: myint, b: myint]
```

## var varY

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L128) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-d8c1376013d6)

```nim
var varY: ptr ptr tuple[x: char, y: char, z: cstring, a: myint, b: myint]
```

## var varX

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L133) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-7bf19ebb490e)

```nim
var varX: tuple[]
```

## var varY

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L134) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-ee67b8aa4088)

```nim
var varY: ptr ptr tuple[]
```

## template MASK

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L138) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-b7447cfe3bc6)

```nim
template MASK(x: untyped): untyped
```

## template CAST1

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L141) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-2dd8983d6ce5)

```nim
template CAST1(x: untyped): untyped
```

## template CAST2

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L144) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c73d91b51a7a)

```nim
template CAST2(x: untyped): untyped
```

## template CAST3

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L147) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-a71a4eb651de)

```nim
template CAST3(x: untyped): untyped
```

## type gchar

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L151) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-6de72d5b63f8)

```nim
type gchar = char
```

## type gunsignedint

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L152) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-6b769b35fcc7)

```nim
type gunsignedint = cint
```

## type guchar

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L153) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-6e60f4cb4263)

```nim
type guchar = cuchar
```

## var these

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L155) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-93428898d7b3)

```nim
var these: cint
```

## proc newPoint

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L157) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-1552a193bc67)

```nim
proc newPoint(): ptr point
```

## const a1

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L192) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-ac765f7af4e4)

```nim
const a1 = 0
```

## const a2

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L193) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-aa41e693a23f)

```nim
const a2 = 4
```

## const a3

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L194) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-aa7e381a3331)

```nim
const a3 = 5
```

## type myEnum

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L197) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-90624100b39c)

```nim
type myEnum = enum
```

## type pMyEnum

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L199) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-64d9972453b5)

```nim
type pMyEnum = ptr myEnum
```

## type myEnum

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L200) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-5869e62f1c8e)

```nim
type myEnum = enum
```

## type pMyEnum

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L202) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-0579ca4bc5bc)

```nim
type pMyEnum = ptr myEnum
```

## const MUILTILINE

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L209) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-7bd460f2eed3)

```nim
const MUILTILINE = "abcxyzdef"
```

## template MULTILINE

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L211) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-1c83dd9daadd)

```nim
template MULTILINE(x, y: untyped): void
```

## type TGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L228) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-efdaa695e40f)

```nim
type TGtkMyStruct {.bycopy.} = object
  a*: mytype
  b*: mytype
```

## type PGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L232) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-b7c7e2835c1b)

```nim
type PGtkMyStruct = ptr TGtkMyStruct
```

## type TGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L233) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-17b27154b035)

```nim
type TGtkMyStruct {.bycopy.} = object
  a*: mytype
  b*: mytype
```

## type PGtkMyStruct

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L237) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-2727b7cf55d7)

```nim
type PGtkMyStruct = ptr TGtkMyStruct
```

## proc IupConvertXYToPos

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L239) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-e1dd1548cc0b)

```nim
proc IupConvertXYToPos(ih: PIhandle; x: cint; y: cint): cint {.cdecl, importc: "IupConvertXYToPos", dynlib: iupdll.}
```

## proc f

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L249) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-8228396b3ecf)

```nim
proc f(): cint {.cdecl, importc: "f", dynlib: iupdll.}
```

## proc g

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L250) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-0ec72ac0d97d)

```nim
proc g(): cint {.cdecl, importc: "g", dynlib: iupdll.}
```

```text
does parse now!
```

## proc f

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L253) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-3d1461cba257)

```nim
proc f(): cint {.cdecl, importc: "f", dynlib: iupdll.}
```

## proc g

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L254) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-8055033b6535)

```nim
proc g(): cint {.cdecl, importc: "g", dynlib: iupdll.}
```

## var x

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L255) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-a00225ca48a2)

```nim
var x {.importc: "x", dynlib: iupdll.}: ptr cint
```

## const abc

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L258) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-ed2955c93c2f)

```nim
const abc = 34
```

## const xyz

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L259) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-6a412d1a512d)

```nim
const xyz = 42
```

## const wuseldusel

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L260) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-359f8fe3c647)

```nim
const wuseldusel = "my string\nconstant"
```

## var x

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L262) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-33503a7cbb37)

```nim
var x {.importc: "x", dynlib: iupdll.}: cstring
```

## type point

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L265) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-201e88d6cc6e)

```nim
type point {.bycopy.} = object
  x*: char
  y*: char
  z*: cstring
```

## proc printf

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L271) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-69602a8df43b)

```nim
proc printf(frmt: cstring; ptrToStrArray: ptr cstringArray; dummy: ptr cint): cstring {.
```

## proc myinlineProc

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L273) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-42ca48fd2c2c)

```nim
proc myinlineProc(frmt: cstring; strArray: cstringArray; dummy: ptr cint): cstring {.
```

## proc myVoidProc

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L277) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c5dbf2ab69a1)

```nim
proc myVoidProc() {.cdecl, importc: "myVoidProc", dynlib: iupdll.}
```

## proc emptyReturn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L278) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-25aa76216823)

```nim
proc emptyReturn() {.cdecl.}
```

## var c2nimBranch

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L283) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-3d8fe95a2a0a)

```nim
var c2nimBranch {.importc: "c2nimBranch", dynlib: iupdll.}: cint
```

## proc spawn

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L287) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-48c470c37b3e)

```nim
proc spawn(a1: ptr pid_t; a2: cstring; a3: ptr spawn_file_actions_t; a4: ptr spawnattr_t; a5: ptr cstring; a6: ptr cstring): cint {.cdecl, importc: "posix_spawn", dynlib: iupdll.}
```

## proc spawn\_file\_actions\_addclose

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L290) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c4adca83f353)

```nim
proc spawn_file_actions_addclose(a1: ptr spawn_file_actions_t; a2: cint): cint {.
```

## proc spawn\_file\_actions\_adddup2

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L292) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c4bd70a649dc)

```nim
proc spawn_file_actions_adddup2(a1: ptr spawn_file_actions_t; a2: cint; a3: cint): cint {.
```

## proc spawn\_file\_actions\_addopen

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L294) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-7d932515b245)

```nim
proc spawn_file_actions_addopen(a1: ptr spawn_file_actions_t; a2: cint; a3: cstring; a4: cint; a5: mode_t): cint {.cdecl, importc: "posix_spawn_file_actions_addopen", dynlib: iupdll.}
```

## proc spawn\_file\_actions\_destroy

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L297) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-feb66a65202d)

```nim
proc spawn_file_actions_destroy(a1: ptr spawn_file_actions_t): cint {.cdecl, importc: "posix_spawn_file_actions_destroy", dynlib: iupdll.}
```

## proc spawn\_file\_actions\_init

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L299) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-eb54997f5f7c)

```nim
proc spawn_file_actions_init(a1: ptr spawn_file_actions_t): cint {.cdecl, importc: "posix_spawn_file_actions_init", dynlib: iupdll.}
```

## proc spawnattr\_destroy

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L301) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c274a76e98c3)

```nim
proc spawnattr_destroy(a1: ptr spawnattr_t): cint {.cdecl, importc: "posix_spawnattr_destroy", dynlib: iupdll.}
```

## proc spawnattr\_getsigdefault

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L303) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-1c4fc1b738a9)

```nim
proc spawnattr_getsigdefault(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_getsigdefault", dynlib: iupdll.}
```

## proc spawnattr\_getflags

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L305) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-a8cb606d0012)

```nim
proc spawnattr_getflags(a1: ptr spawnattr_t; a2: ptr cshort): cint {.cdecl, importc: "posix_spawnattr_getflags", dynlib: iupdll.}
```

## proc spawnattr\_getpgroup

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L307) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c871c2f92fd3)

```nim
proc spawnattr_getpgroup(a1: ptr spawnattr_t; a2: ptr pid_t): cint {.cdecl, importc: "posix_spawnattr_getpgroup", dynlib: iupdll.}
```

## proc spawnattr\_getschedparam

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L309) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-9d5cdc6e9708)

```nim
proc spawnattr_getschedparam(a1: ptr spawnattr_t; a2: ptr sched_param): cint {.cdecl, importc: "posix_spawnattr_getschedparam", dynlib: iupdll.}
```

## proc spawnattr\_getschedpolicy

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L311) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-50a41f4bb402)

```nim
proc spawnattr_getschedpolicy(a1: ptr spawnattr_t; a2: ptr cint): cint {.cdecl, importc: "posix_spawnattr_getschedpolicy", dynlib: iupdll.}
```

## proc spawnattr\_getsigmask

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L313) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-8356fe818c5e)

```nim
proc spawnattr_getsigmask(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_getsigmask", dynlib: iupdll.}
```

## proc spawnattr\_init

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L315) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-b5b573fc808f)

```nim
proc spawnattr_init(a1: ptr spawnattr_t): cint {.cdecl, importc: "posix_spawnattr_init", dynlib: iupdll.}
```

## proc spawnattr\_setsigdefault

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L317) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-c93e4690deca)

```nim
proc spawnattr_setsigdefault(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_setsigdefault", dynlib: iupdll.}
```

## proc spawnattr\_setflags

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L319) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-ae4b4320ddda)

```nim
proc spawnattr_setflags(a1: ptr spawnattr_t; a2: cshort): cint {.cdecl, importc: "posix_spawnattr_setflags", dynlib: iupdll.}
```

## proc spawnattr\_setpgroup

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L321) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-facf3797702f)

```nim
proc spawnattr_setpgroup(a1: ptr spawnattr_t; a2: pid_t): cint {.cdecl, importc: "posix_spawnattr_setpgroup", dynlib: iupdll.}
```

## proc spawnattr\_setschedparam

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L323) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-0ed34736ef89)

```nim
proc spawnattr_setschedparam(a1: ptr spawnattr_t; a2: ptr sched_param): cint {.cdecl, importc: "posix_spawnattr_setschedparam", dynlib: iupdll.}
```

## proc spawnattr\_setschedpolicy

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L325) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-cc3966335cbf)

```nim
proc spawnattr_setschedpolicy(a1: ptr spawnattr_t; a2: cint): cint {.cdecl, importc: "posix_spawnattr_setschedpolicy", dynlib: iupdll.}
```

## proc spawnattr\_setsigmask

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L327) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-9b72e299bfb6)

```nim
proc spawnattr_setsigmask(a1: ptr spawnattr_t; a2: ptr sigset_t): cint {.cdecl, importc: "posix_spawnattr_setsigmask", dynlib: iupdll.}
```

## proc spawnp

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L329) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-e99837125f3b)

```nim
proc spawnp(a1: ptr pid_t; a2: cstring; a3: ptr spawn_file_actions_t; a4: ptr spawnattr_t; a5: ptr cstring; a6: ptr cstring): cint {.cdecl, importc: "posix_spawnp", dynlib: iupdll.}
```

## type RGBType

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L333) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-99e6a8d9afd0)

```nim
type RGBType {.bycopy.} = object
  R*: cfloat
  G*: cfloat
  B*: cfloat
```

## type HWBType

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L338) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-607250cdb696)

```nim
type HWBType {.bycopy.} = object
  H*: cfloat
  W*: cfloat
  B*: cfloat
```

## proc RGB\_to\_HWB

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L344) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-9b668ab74a29)

```nim
proc RGB_to_HWB(RGB: RGBType; HWB: ptr HWBType): ptr HWBType {.cdecl.}
```

## proc clip\_1d

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L368) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-321dbf3e0bb7)

```nim
proc clip_1d(x0: ptr cint; y0: ptr cint; x1: ptr cint; y1: ptr cint; mindim: cint; maxdim: cint): cint {.cdecl.}
```

## proc gdImageBrushApply

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L419) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-91bcd55ba20c)

```nim
proc gdImageBrushApply(im: gdImagePtr; x: cint; y: cint) {.cdecl.}
```

## proc gdImageSetPixel

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/systest.nim#L501) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-e01ded4a14ec.html#s-54ef078b7f3c)

```nim
proc gdImageSetPixel(im: gdImagePtr; x: cint; y: cint; color: cint) {.cdecl.}
```
