# std/jscore — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/jscore

assert ['a', 'b', 'c', 'd', 'e'].copyWithin(0, 3, 4) == @['d', 'b', 'c', 'd', 'e']
assert ['a', 'b', 'c', 'd', 'e'].copyWithin(1, 3) == @['a', 'd', 'e', 'd', 'e']
assert [1, 2, 3, 4, 5].copyWithin(-2) == @[1, 2, 3, 1, 2]
assert [1, 2, 3, 4, 5].copyWithin(0, 3) == @[4, 5, 3, 4, 5]
assert [1, 2, 3, 4, 5].copyWithin(0, 3, 4) == @[4, 2, 3, 4, 5]
assert [1, 2, 3, 4, 5].copyWithin(-2, -3, -1) == @[1, 2, 3, 3, 4]
```

## type MathLib

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L22) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-56cf8fa5c578)

```nim
type MathLib = ref object
```

## type JsonLib

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L23) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-79da768fea97)

```nim
type JsonLib = ref object
```

## type DateLib

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L24) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-6bb12e925d96)

```nim
type DateLib = ref object
```

## type DateTime

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L25) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-fa8a8df2d11c)

```nim
type DateTime = ref object
```

## var Math

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L28) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-6e6b11e5ef48)

```nim
var Math {.importc, nodecl.}: MathLib
```

## var Date

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L29) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-52703c963bc5)

```nim
var Date {.importc, nodecl.}: DateLib
```

## var JSON

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L30) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-dbdf00b82ff0)

```nim
var JSON {.importc, nodecl.}: JsonLib
```

## proc abs

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L33) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-de6d89d67f6d)

```nim
proc abs(m: MathLib, a: SomeNumber): SomeNumber {.importcpp.}
```

## proc acos

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L34) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-2cf6487095c5)

```nim
proc acos(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc acosh

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L35) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-388953c3cd90)

```nim
proc acosh(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc asin

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L36) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-1480eab07c3c)

```nim
proc asin(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc asinh

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L37) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-eb6dd043b755)

```nim
proc asinh(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc atan

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L38) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-65c8235e700e)

```nim
proc atan(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc atan2

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L39) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-219c1b50a6f5)

```nim
proc atan2(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc atanh

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L40) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-2b41f549e71d)

```nim
proc atanh(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc cbrt

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L41) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-58e635be1186)

```nim
proc cbrt(m: MathLib, f: SomeFloat): SomeFloat {.importcpp.}
```

## proc ceil

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L42) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-4025dc11abad)

```nim
proc ceil(m: MathLib, f: SomeFloat): SomeFloat {.importcpp.}
```

## proc clz32

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L43) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-d1fdc0e18375)

```nim
proc clz32(m: MathLib, f: SomeInteger): int {.importcpp.}
```

## proc cos

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L44) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-45c5023e54d1)

```nim
proc cos(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc cosh

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L45) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-b786f8ee07de)

```nim
proc cosh(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc exp

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L46) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-c5d80a4226be)

```nim
proc exp(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc expm1

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L47) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-bb82ded84a5e)

```nim
proc expm1(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc floor

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L48) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-a7f5e6ace7d2)

```nim
proc floor(m: MathLib, f: SomeFloat): int {.importcpp.}
```

## proc fround

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L49) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-e65579b60ca4)

```nim
proc fround(m: MathLib, f: SomeFloat): float32 {.importcpp.}
```

## proc hypot

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L50) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-54ad87838a10)

```nim
proc hypot(m: MathLib, args: varargs[distinct SomeNumber]): float {.importcpp.}
```

## proc imul

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L51) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-9d2eedc45339)

```nim
proc imul(m: MathLib, a, b: int32): int32 {.importcpp.}
```

## proc log

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L52) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-86cafa2ee023)

```nim
proc log(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc log10

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L53) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-d3f473ddea14)

```nim
proc log10(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc log1p

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L54) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-01e4a50ce555)

```nim
proc log1p(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc log2

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L55) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-5bece3fc661e)

```nim
proc log2(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc max

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L56) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-4a440a0f6f71)

```nim
proc max(m: MathLib, a, b: SomeNumber): SomeNumber {.importcpp.}
```

## proc min

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L57) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-51aafafdcc79)

```nim
proc min[T: SomeNumber | JsRoot](m: MathLib, a, b: T): T {.importcpp.}
```

## proc pow

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L58) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-e0bb3f6ca22c)

```nim
proc pow(m: MathLib, a, b: distinct SomeNumber): float {.importcpp.}
```

## proc random

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L59) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-123aff610951)

```nim
proc random(m: MathLib): float {.importcpp.}
```

## proc round

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L60) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-3a689bf4ed89)

```nim
proc round(m: MathLib, f: SomeFloat): int {.importcpp.}
```

## proc sign

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L61) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-7ed7fc2b5096)

```nim
proc sign(m: MathLib, f: SomeNumber): int {.importcpp.}
```

## proc sin

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L62) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-be69442ebc7e)

```nim
proc sin(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc sinh

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L63) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-9c6f97952936)

```nim
proc sinh(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc sqrt

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L64) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-d77dd9589b7e)

```nim
proc sqrt(m: MathLib, f: SomeFloat): SomeFloat {.importcpp.}
```

## proc tan

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L65) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-ddab7c207cc0)

```nim
proc tan(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc tanh

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L66) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-674c9d3a6056)

```nim
proc tanh(m: MathLib, a: SomeNumber): float {.importcpp.}
```

## proc trunc

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L67) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-a307d9010dad)

```nim
proc trunc(m: MathLib, f: SomeFloat): int {.importcpp.}
```

## proc now

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L70) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-18a17ac5d504)

```nim
proc now(d: DateLib): int {.importcpp.}
```

## proc UTC

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L71) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-e857e7a8fd38)

```nim
proc UTC(d: DateLib): int {.importcpp.}
```

## proc parse

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L72) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-53d570d2d6d5)

```nim
proc parse(d: DateLib, s: cstring): int {.importcpp.}
```

## proc newDate

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L74) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-06c69210ac61)

```nim
proc newDate(): DateTime {.
```

## proc newDate

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L77) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-092ad8d97c65)

```nim
proc newDate(date: int|string): DateTime {.
```

## proc newDate

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L87) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-013e53a3e5df)

```nim
proc newDate(year, month, day, hours, minutes, seconds, milliseconds: int): DateTime {.
```

## proc getDay

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L91) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-3795b8e3ea4d)

```nim
proc getDay(d: DateTime): int {.importcpp.}
```

## proc getFullYear

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L92) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-ac2913cf4bcf)

```nim
proc getFullYear(d: DateTime): int {.importcpp.}
```

## proc getHours

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L93) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-8357c9f86459)

```nim
proc getHours(d: DateTime): int {.importcpp.}
```

## proc getMilliseconds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L94) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-81b5c40a9776)

```nim
proc getMilliseconds(d: DateTime): int {.importcpp.}
```

## proc getMinutes

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L95) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-69f15749822b)

```nim
proc getMinutes(d: DateTime): int {.importcpp.}
```

## proc getMonth

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L96) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-a27791960582)

```nim
proc getMonth(d: DateTime): int {.importcpp.}
```

## proc getSeconds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L97) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-d63c90ac6fa5)

```nim
proc getSeconds(d: DateTime): int {.importcpp.}
```

## proc getTime

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L98) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-c55016f16a7c)

```nim
proc getTime(d: DateTime): int {.importcpp.}
```

## proc getTimezoneOffset

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L99) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-ab78570dd6a0)

```nim
proc getTimezoneOffset(d: DateTime): int {.importcpp.}
```

## proc getUTCDate

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L100) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-b99be2fde916)

```nim
proc getUTCDate(d: DateTime): int {.importcpp.}
```

## proc getUTCDay

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L101) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-df3f06fd46a7)

```nim
proc getUTCDay(d: DateTime): int {.importcpp.}
```

## proc getUTCFullYear

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L102) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-d1bd3c31e96a)

```nim
proc getUTCFullYear(d: DateTime): int {.importcpp.}
```

## proc getUTCHours

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L103) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-b7713eead38b)

```nim
proc getUTCHours(d: DateTime): int {.importcpp.}
```

## proc getUTCMilliseconds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L104) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-f09e4fc0858a)

```nim
proc getUTCMilliseconds(d: DateTime): int {.importcpp.}
```

## proc getUTCMinutes

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L105) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-3f0431cf171c)

```nim
proc getUTCMinutes(d: DateTime): int {.importcpp.}
```

## proc getUTCMonth

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L106) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-a30c578ef59c)

```nim
proc getUTCMonth(d: DateTime): int {.importcpp.}
```

## proc getUTCSeconds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L107) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-3b75818ff367)

```nim
proc getUTCSeconds(d: DateTime): int {.importcpp.}
```

## proc getYear

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L108) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-e561b6397976)

```nim
proc getYear(d: DateTime): int {.importcpp.}
```

## proc setFullYear

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L110) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-0380774601f9)

```nim
proc setFullYear(d: DateTime, year: int) {.importcpp.}
```

## func toDateString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L112) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-2589a54cb7d7)

```nim
func toDateString(d: DateTime): cstring {.importcpp.}
```

## func toISOString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L113) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-c09e03f671e1)

```nim
func toISOString(d: DateTime): cstring {.importcpp.}
```

## func toJSON

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L114) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-ba1cc084cf3e)

```nim
func toJSON(d: DateTime): cstring {.importcpp.}
```

## proc toString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L115) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-76985b900a46)

```nim
proc toString(d: DateTime): cstring {.importcpp.}
```

## func toTimeString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L116) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-5be170cdf1b9)

```nim
func toTimeString(d: DateTime): cstring {.importcpp.}
```

## func toUTCString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L117) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-1ac8ef924f99)

```nim
func toUTCString(d: DateTime): cstring {.importcpp.}
```

## proc stringify

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L120) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-58bdc97c5f08)

```nim
proc stringify(l: JsonLib, s: JsRoot): cstring {.importcpp.}
```

## proc parse

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jscore.nim#L121) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dd3c7b5ad07b.html#s-45bcd8828741)

```nim
proc parse(l: JsonLib, s: cstring): JsRoot {.importcpp.}
```
