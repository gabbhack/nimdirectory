# std/colors — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/colors

var
  a = Color(0xaa_00_ff)
  b = Color(0x11_cc_cc)
assert a + b == Color(0xbb_cc_ff)
```

## type Color

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L16) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c5dd94411f2b)

```nim
type Color = distinct int
```

```text
A color stored as RGB, e.g. `0xff00cc`.
```

## proc ==

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L18) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6de6aa80d214)

```nim
proc `==`(a, b: Color): bool {.borrow.}
```

````text
Compares two colors.

  ```Nim
  var
    a = Color(0xff_00_ff)
    b = colFuchsia
    c = Color(0x00_ff_cc)
  assert a == b
  assert not (a == c)
  ```
````

## proc +

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L51) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-e4c414dd0669)

```nim
proc `+`(a, b: Color): Color
```

```text
Adds two colors.

This uses saturated arithmetic, so that each color
component cannot overflow (255 is used as a maximum).
```

## proc -

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L65) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6e86722ee567)

```nim
proc `-`(a, b: Color): Color
```

```text
Subtracts two colors.

This uses saturated arithmetic, so that each color
component cannot underflow (0 is used as a minimum).
```

## proc extractRGB

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L79) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-895e04762d55)

```nim
proc extractRGB(a: Color): tuple[r, g, b: range[0..255]]
```

```text
Extracts the red/green/blue components of the color `a`.
```

## proc intensity

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L99) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-5b791b729deb)

```nim
proc intensity(a: Color, f: float): Color
```

```text
Returns `a` with intensity `f`. `f` should be a float from 0.0 (completely
dark) to 1.0 (full color intensity).
```

## template mix

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L118) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-50cb26c1e2bb)

```nim
template mix(a, b: Color, fn: untyped): untyped
```

```text
Uses `fn` to mix the colors `a` and `b`.

`fn` is invoked for each component R, G, and B.
If `fn`'s result is not in the `range[0..255]`,
it will be saturated to be so.
```

## const colAliceBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L149) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-a25b76fa2350)

```nim
const colAliceBlue = Color(0xF0F8FF)
```

## const colAntiqueWhite

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L150) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-f8db1c3f2a50)

```nim
const colAntiqueWhite = Color(0xFAEBD7)
```

## const colAqua

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L151) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-eb9f1005dfd2)

```nim
const colAqua = Color(0x00FFFF)
```

## const colAquamarine

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L152) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-82e442d64ac8)

```nim
const colAquamarine = Color(0x7FFFD4)
```

## const colAzure

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L153) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-98f155624be0)

```nim
const colAzure = Color(0xF0FFFF)
```

## const colBeige

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L154) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6afa3ce96a0e)

```nim
const colBeige = Color(0xF5F5DC)
```

## const colBisque

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L155) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-4553d35c4c73)

```nim
const colBisque = Color(0xFFE4C4)
```

## const colBlack

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L156) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-bec91c4ed201)

```nim
const colBlack = Color(0x000000)
```

## const colBlanchedAlmond

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L157) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ed4a03c1bd8e)

```nim
const colBlanchedAlmond = Color(0xFFEBCD)
```

## const colBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L158) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6e4c8e4901ab)

```nim
const colBlue = Color(0x0000FF)
```

## const colBlueViolet

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L159) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-96b405362b73)

```nim
const colBlueViolet = Color(0x8A2BE2)
```

## const colBrown

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L160) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-429915e7a406)

```nim
const colBrown = Color(0xA52A2A)
```

## const colBurlyWood

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L161) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c15174bdc791)

```nim
const colBurlyWood = Color(0xDEB887)
```

## const colCadetBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L162) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-1714602eaed3)

```nim
const colCadetBlue = Color(0x5F9EA0)
```

## const colChartreuse

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L163) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-23d41fbb5001)

```nim
const colChartreuse = Color(0x7FFF00)
```

## const colChocolate

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L164) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c9583361ed80)

```nim
const colChocolate = Color(0xD2691E)
```

## const colCoral

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L165) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-7fe1e5c220f1)

```nim
const colCoral = Color(0xFF7F50)
```

## const colCornflowerBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L166) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d4fa34472dfc)

```nim
const colCornflowerBlue = Color(0x6495ED)
```

## const colCornsilk

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L167) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d9b52db42834)

```nim
const colCornsilk = Color(0xFFF8DC)
```

## const colCrimson

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L168) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-fda6a8def88b)

```nim
const colCrimson = Color(0xDC143C)
```

## const colCyan

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L169) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-0434086774e2)

```nim
const colCyan = Color(0x00FFFF)
```

## const colDarkBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L170) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-56a35b950d35)

```nim
const colDarkBlue = Color(0x00008B)
```

## const colDarkCyan

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L171) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d1ac542e2dfa)

```nim
const colDarkCyan = Color(0x008B8B)
```

## const colDarkGoldenRod

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L172) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-5740d57ad5a9)

```nim
const colDarkGoldenRod = Color(0xB8860B)
```

## const colDarkGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L173) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-902cd1a3e1a3)

```nim
const colDarkGray = Color(0xA9A9A9)
```

## const colDarkGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L174) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-9d834dc17554)

```nim
const colDarkGreen = Color(0x006400)
```

## const colDarkGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L175) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-135dc97b52a9)

```nim
const colDarkGrey = Color(0xA9A9A9)
```

## const colDarkKhaki

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L176) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2ad56b287dad)

```nim
const colDarkKhaki = Color(0xBDB76B)
```

## const colDarkMagenta

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L177) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c95f246007c4)

```nim
const colDarkMagenta = Color(0x8B008B)
```

## const colDarkOliveGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L178) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2d002345dcc9)

```nim
const colDarkOliveGreen = Color(0x556B2F)
```

## const colDarkorange

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L179) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-a5050b3f8564)

```nim
const colDarkorange = Color(0xFF8C00)
```

## const colDarkOrchid

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L180) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6cca09e2921a)

```nim
const colDarkOrchid = Color(0x9932CC)
```

## const colDarkRed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L181) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ead505eec612)

```nim
const colDarkRed = Color(0x8B0000)
```

## const colDarkSalmon

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L182) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-18f0c53dbd8c)

```nim
const colDarkSalmon = Color(0xE9967A)
```

## const colDarkSeaGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L183) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-70130c11c709)

```nim
const colDarkSeaGreen = Color(0x8FBC8F)
```

## const colDarkSlateBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L184) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-628290c05055)

```nim
const colDarkSlateBlue = Color(0x483D8B)
```

## const colDarkSlateGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L185) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-a8dfe92f35e2)

```nim
const colDarkSlateGray = Color(0x2F4F4F)
```

## const colDarkSlateGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L186) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-5b84ee838421)

```nim
const colDarkSlateGrey = Color(0x2F4F4F)
```

## const colDarkTurquoise

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L187) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-b7899a00c41c)

```nim
const colDarkTurquoise = Color(0x00CED1)
```

## const colDarkViolet

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L188) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-91a8dc727522)

```nim
const colDarkViolet = Color(0x9400D3)
```

## const colDeepPink

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L189) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-9009a50a582e)

```nim
const colDeepPink = Color(0xFF1493)
```

## const colDeepSkyBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L190) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2a6af37f169a)

```nim
const colDeepSkyBlue = Color(0x00BFFF)
```

## const colDimGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L191) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-27376a09d3ee)

```nim
const colDimGray = Color(0x696969)
```

## const colDimGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L192) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-b9e0d4272690)

```nim
const colDimGrey = Color(0x696969)
```

## const colDodgerBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L193) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2f27749ebadd)

```nim
const colDodgerBlue = Color(0x1E90FF)
```

## const colFireBrick

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L194) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-b496526f51ff)

```nim
const colFireBrick = Color(0xB22222)
```

## const colFloralWhite

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L195) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-270ef9c94498)

```nim
const colFloralWhite = Color(0xFFFAF0)
```

## const colForestGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L196) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-cbdb8219fb62)

```nim
const colForestGreen = Color(0x228B22)
```

## const colFuchsia

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L197) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-e630f3e5dc09)

```nim
const colFuchsia = Color(0xFF00FF)
```

## const colGainsboro

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L198) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2e88fb4b5518)

```nim
const colGainsboro = Color(0xDCDCDC)
```

## const colGhostWhite

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L199) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6fb1587b5bb4)

```nim
const colGhostWhite = Color(0xF8F8FF)
```

## const colGold

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L200) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ee37e8a5dc39)

```nim
const colGold = Color(0xFFD700)
```

## const colGoldenRod

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L201) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-a6aed734e51e)

```nim
const colGoldenRod = Color(0xDAA520)
```

## const colGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L202) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-132d16c3a456)

```nim
const colGray = Color(0x808080)
```

## const colGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L203) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-20e3f34c7514)

```nim
const colGreen = Color(0x008000)
```

## const colGreenYellow

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L204) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-80dad4860009)

```nim
const colGreenYellow = Color(0xADFF2F)
```

## const colGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L205) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-af1d3c6fbd59)

```nim
const colGrey = Color(0x808080)
```

## const colHoneyDew

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L206) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-21ef32028cb3)

```nim
const colHoneyDew = Color(0xF0FFF0)
```

## const colHotPink

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L207) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-8fd9f99a878e)

```nim
const colHotPink = Color(0xFF69B4)
```

## const colIndianRed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L208) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-0fd9de671c95)

```nim
const colIndianRed = Color(0xCD5C5C)
```

## const colIndigo

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L209) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-4318e20ac379)

```nim
const colIndigo = Color(0x4B0082)
```

## const colIvory

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L210) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-bab0e2ac37dd)

```nim
const colIvory = Color(0xFFFFF0)
```

## const colKhaki

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L211) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-3ec92c6a2c62)

```nim
const colKhaki = Color(0xF0E68C)
```

## const colLavender

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L212) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c48ecb589b41)

```nim
const colLavender = Color(0xE6E6FA)
```

## const colLavenderBlush

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L213) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-73ccdca3698b)

```nim
const colLavenderBlush = Color(0xFFF0F5)
```

## const colLawnGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L214) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-e1e24cd6b6ad)

```nim
const colLawnGreen = Color(0x7CFC00)
```

## const colLemonChiffon

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L215) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2ee55119fe41)

```nim
const colLemonChiffon = Color(0xFFFACD)
```

## const colLightBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L216) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-5b6aa78ca952)

```nim
const colLightBlue = Color(0xADD8E6)
```

## const colLightCoral

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L217) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-400bd68a1a0a)

```nim
const colLightCoral = Color(0xF08080)
```

## const colLightCyan

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L218) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-1b33795dac6e)

```nim
const colLightCyan = Color(0xE0FFFF)
```

## const colLightGoldenRodYellow

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L219) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d42812c6ecba)

```nim
const colLightGoldenRodYellow = Color(0xFAFAD2)
```

## const colLightGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L220) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-f74fbde065a2)

```nim
const colLightGray = Color(0xD3D3D3)
```

## const colLightGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L221) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6d86eb729916)

```nim
const colLightGreen = Color(0x90EE90)
```

## const colLightGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L222) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-dda063c309cd)

```nim
const colLightGrey = Color(0xD3D3D3)
```

## const colLightPink

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L223) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-7dad8b996edc)

```nim
const colLightPink = Color(0xFFB6C1)
```

## const colLightSalmon

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L224) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-db7f16912b36)

```nim
const colLightSalmon = Color(0xFFA07A)
```

## const colLightSeaGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L225) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-06b28bb70367)

```nim
const colLightSeaGreen = Color(0x20B2AA)
```

## const colLightSkyBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L226) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-78a45fae8508)

```nim
const colLightSkyBlue = Color(0x87CEFA)
```

## const colLightSlateGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L227) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-4230f070754e)

```nim
const colLightSlateGray = Color(0x778899)
```

## const colLightSlateGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L228) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-bf5cdf81c229)

```nim
const colLightSlateGrey = Color(0x778899)
```

## const colLightSteelBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L229) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-5991964da3d6)

```nim
const colLightSteelBlue = Color(0xB0C4DE)
```

## const colLightYellow

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L230) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-f12f1b97776e)

```nim
const colLightYellow = Color(0xFFFFE0)
```

## const colLime

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L231) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-adbce133cb04)

```nim
const colLime = Color(0x00FF00)
```

## const colLimeGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L232) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-dfa4ce3434af)

```nim
const colLimeGreen = Color(0x32CD32)
```

## const colLinen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L233) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-83a54c7f06fa)

```nim
const colLinen = Color(0xFAF0E6)
```

## const colMagenta

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L234) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-3538a0299945)

```nim
const colMagenta = Color(0xFF00FF)
```

## const colMaroon

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L235) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-829fb7d322be)

```nim
const colMaroon = Color(0x800000)
```

## const colMediumAquaMarine

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L236) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-97e593891194)

```nim
const colMediumAquaMarine = Color(0x66CDAA)
```

## const colMediumBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L237) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-4631a16303d6)

```nim
const colMediumBlue = Color(0x0000CD)
```

## const colMediumOrchid

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L238) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-7f21956a45cb)

```nim
const colMediumOrchid = Color(0xBA55D3)
```

## const colMediumPurple

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L239) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-03cdf0df4b46)

```nim
const colMediumPurple = Color(0x9370DB)
```

## const colMediumSeaGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L240) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-274a893906e7)

```nim
const colMediumSeaGreen = Color(0x3CB371)
```

## const colMediumSlateBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L241) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-7405f358c5ad)

```nim
const colMediumSlateBlue = Color(0x7B68EE)
```

## const colMediumSpringGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L242) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-8740c456c0d6)

```nim
const colMediumSpringGreen = Color(0x00FA9A)
```

## const colMediumTurquoise

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L243) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-18a4d67814c2)

```nim
const colMediumTurquoise = Color(0x48D1CC)
```

## const colMediumVioletRed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L244) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-76cb04bce031)

```nim
const colMediumVioletRed = Color(0xC71585)
```

## const colMidnightBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L245) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ff3d237f38b5)

```nim
const colMidnightBlue = Color(0x191970)
```

## const colMintCream

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L246) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-a443ed99f68a)

```nim
const colMintCream = Color(0xF5FFFA)
```

## const colMistyRose

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L247) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-89b90b3bd15b)

```nim
const colMistyRose = Color(0xFFE4E1)
```

## const colMoccasin

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L248) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-f2a9269d588f)

```nim
const colMoccasin = Color(0xFFE4B5)
```

## const colNavajoWhite

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L249) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-7e95cbeab67f)

```nim
const colNavajoWhite = Color(0xFFDEAD)
```

## const colNavy

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L250) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-4e3feb3397fd)

```nim
const colNavy = Color(0x000080)
```

## const colOldLace

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L251) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ebef74c82f6a)

```nim
const colOldLace = Color(0xFDF5E6)
```

## const colOlive

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L252) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-049bdc58e237)

```nim
const colOlive = Color(0x808000)
```

## const colOliveDrab

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L253) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c74183cad959)

```nim
const colOliveDrab = Color(0x6B8E23)
```

## const colOrange

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L254) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-f7cf1b55f88d)

```nim
const colOrange = Color(0xFFA500)
```

## const colOrangeRed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L255) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ff779deb6743)

```nim
const colOrangeRed = Color(0xFF4500)
```

## const colOrchid

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L256) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-72ae7a824629)

```nim
const colOrchid = Color(0xDA70D6)
```

## const colPaleGoldenRod

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L257) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d10b4655b850)

```nim
const colPaleGoldenRod = Color(0xEEE8AA)
```

## const colPaleGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L258) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2412ae325f61)

```nim
const colPaleGreen = Color(0x98FB98)
```

## const colPaleTurquoise

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L259) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-3201e9fee0c7)

```nim
const colPaleTurquoise = Color(0xAFEEEE)
```

## const colPaleVioletRed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L260) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-94cb2e4b2185)

```nim
const colPaleVioletRed = Color(0xDB7093)
```

## const colPapayaWhip

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L261) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2f63414f90cf)

```nim
const colPapayaWhip = Color(0xFFEFD5)
```

## const colPeachPuff

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L262) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c97babbe78ae)

```nim
const colPeachPuff = Color(0xFFDAB9)
```

## const colPeru

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L263) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d80305e3d1f0)

```nim
const colPeru = Color(0xCD853F)
```

## const colPink

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L264) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c918a38a12a9)

```nim
const colPink = Color(0xFFC0CB)
```

## const colPlum

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L265) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-b6a903842bf8)

```nim
const colPlum = Color(0xDDA0DD)
```

## const colPowderBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L266) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-fa866e5655bd)

```nim
const colPowderBlue = Color(0xB0E0E6)
```

## const colPurple

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L267) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-e12a34877250)

```nim
const colPurple = Color(0x800080)
```

## const colRebeccaPurple

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L268) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-daa53f8d7ab6)

```nim
const colRebeccaPurple = Color(0x663399)
```

## const colRed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L269) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-58e4781140f5)

```nim
const colRed = Color(0xFF0000)
```

## const colRosyBrown

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L270) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ea3cf7e501a5)

```nim
const colRosyBrown = Color(0xBC8F8F)
```

## const colRoyalBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L271) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-10e058244406)

```nim
const colRoyalBlue = Color(0x4169E1)
```

## const colSaddleBrown

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L272) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2380c5749ee4)

```nim
const colSaddleBrown = Color(0x8B4513)
```

## const colSalmon

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L273) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c618679a59e6)

```nim
const colSalmon = Color(0xFA8072)
```

## const colSandyBrown

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L274) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-61c9596e1926)

```nim
const colSandyBrown = Color(0xF4A460)
```

## const colSeaGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L275) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-38966d0b41ef)

```nim
const colSeaGreen = Color(0x2E8B57)
```

## const colSeaShell

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L276) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-686c58928698)

```nim
const colSeaShell = Color(0xFFF5EE)
```

## const colSienna

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L277) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-0c3d4b83cebb)

```nim
const colSienna = Color(0xA0522D)
```

## const colSilver

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L278) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-52a9cc61c726)

```nim
const colSilver = Color(0xC0C0C0)
```

## const colSkyBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L279) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-c712c10264c1)

```nim
const colSkyBlue = Color(0x87CEEB)
```

## const colSlateBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L280) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-34b9f3a2aa03)

```nim
const colSlateBlue = Color(0x6A5ACD)
```

## const colSlateGray

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L281) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-8ddfd605c001)

```nim
const colSlateGray = Color(0x708090)
```

## const colSlateGrey

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L282) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-41c1859de444)

```nim
const colSlateGrey = Color(0x708090)
```

## const colSnow

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L283) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-167c832b33b5)

```nim
const colSnow = Color(0xFFFAFA)
```

## const colSpringGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L284) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-db5e9ab44e80)

```nim
const colSpringGreen = Color(0x00FF7F)
```

## const colSteelBlue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L285) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-5b90b0e1bd17)

```nim
const colSteelBlue = Color(0x4682B4)
```

## const colTan

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L286) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d13cff8dd15a)

```nim
const colTan = Color(0xD2B48C)
```

## const colTeal

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L287) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-126a01befb3c)

```nim
const colTeal = Color(0x008080)
```

## const colThistle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L288) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-09cc17b134ee)

```nim
const colThistle = Color(0xD8BFD8)
```

## const colTomato

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L289) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-6132f7ab4897)

```nim
const colTomato = Color(0xFF6347)
```

## const colTurquoise

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L290) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-339a3cfb6570)

```nim
const colTurquoise = Color(0x40E0D0)
```

## const colViolet

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L291) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d1f690e823c4)

```nim
const colViolet = Color(0xEE82EE)
```

## const colWheat

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L292) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-083b916e6ec6)

```nim
const colWheat = Color(0xF5DEB3)
```

## const colWhite

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L293) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-8202db8cd23c)

```nim
const colWhite = Color(0xFFFFFF)
```

## const colWhiteSmoke

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L294) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-aa52187a3a82)

```nim
const colWhiteSmoke = Color(0xF5F5F5)
```

## const colYellow

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L295) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-bdcac2a967fb)

```nim
const colYellow = Color(0xFFFF00)
```

## const colYellowGreen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L296) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-ee8a7312190e)

```nim
const colYellowGreen = Color(0x9ACD32)
```

## proc $

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L448) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-2319a552d88b)

```nim
proc `$`(c: Color): string
```

```text
Converts a color into its textual representation.
```

## proc parseColor

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L458) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-e08af036c930)

```nim
proc parseColor(name: string): Color
```

```text
Parses `name` to a color value.

If no valid color could be parsed `ValueError` is raised.
Case insensitive.
```

## proc isColor

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L480) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-72d40dd58588)

```nim
proc isColor(name: string): bool
```

```text
Returns true if `name` is a known color name or a hexadecimal color
prefixed with `#`. Case insensitive.
```

## proc rgb

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/colors.nim#L501) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-123aafda1f86.html#s-d360dc5a0628)

```nim
proc rgb(r, g, b: range[0..255]): Color
```

```text
Constructs a color from RGB values.
```
