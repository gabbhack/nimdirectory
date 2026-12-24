# pixie 6.1.0 API

Reference: [pixie](https://nimble.eu.org/docs/pixie/6.1.0/) · source · 411 indexed declarations

Commit: de230f6d061d0b6d6288fc7988de753f22cdd366 · Compiler: unknown · Coverage: 41%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/pixie.nim(3, 3) Error: cannot open file: bumpy
```

## Declared requirements

```text
nim >= 2.0.0
vmath >= 3.0.0
chroma >= 1.0.0
zippy >= 0.10.16
flatty >= 0.3.4
nimsimd >= 1.3.2
bumpy >= 1.1.3
crunchy >= 0.1.11
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [pixie](https://nimble.eu.org/docs/pixie/6.1.0/m-d540de35a4b3.md): 11 declarations
- [pixie/blends](https://nimble.eu.org/docs/pixie/6.1.0/m-f8838e17ae01.md): 22 declarations
- [pixie/common](https://nimble.eu.org/docs/pixie/6.1.0/m-2777dbb183e3.md): 11 declarations
- [pixie/contexts](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.md): 86 declarations
- [pixie/fileformats/bmp](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.md): 7 declarations
- [pixie/fileformats/gif](https://nimble.eu.org/docs/pixie/6.1.0/m-ca103f3ae5aa.md): 6 declarations
- [pixie/fileformats/jpeg](https://nimble.eu.org/docs/pixie/6.1.0/m-87ed599b246e.md): 4 declarations
- [pixie/fileformats/png](https://nimble.eu.org/docs/pixie/6.1.0/m-3d16d9d5a717.md): 13 declarations
- [pixie/fileformats/ppm](https://nimble.eu.org/docs/pixie/6.1.0/m-2ad8879fce87.md): 5 declarations
- [pixie/fileformats/qoi](https://nimble.eu.org/docs/pixie/6.1.0/m-e1143201af76.md): 10 declarations
- [pixie/fileformats/svg](https://nimble.eu.org/docs/pixie/6.1.0/m-f800245b76cf.md): 6 declarations
- [pixie/fileformats/tiff](https://nimble.eu.org/docs/pixie/6.1.0/m-48a279ea1c7b.md): 8 declarations
- [pixie/fontformats/opentype](https://nimble.eu.org/docs/pixie/6.1.0/m-8e8a1118f04b.md): 26 declarations
- [pixie/fontformats/svgfont](https://nimble.eu.org/docs/pixie/6.1.0/m-c97268119d2f.md): 6 declarations
- [pixie/fonts](https://nimble.eu.org/docs/pixie/6.1.0/m-c003f71113ef.md): 43 declarations
- [pixie/imagebase64](https://nimble.eu.org/docs/pixie/6.1.0/m-34cc5071ecb5.md): 2 declarations
- [pixie/images](https://nimble.eu.org/docs/pixie/6.1.0/m-0d20c00c8691.md): 32 declarations
- [pixie/internal](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.md): 9 declarations
- [pixie/paints](https://nimble.eu.org/docs/pixie/6.1.0/m-cf813d0bff1a.md): 9 declarations
- [pixie/paths](https://nimble.eu.org/docs/pixie/6.1.0/m-aeb6e38eb78f.md): 43 declarations
- [pixie/simd](https://nimble.eu.org/docs/pixie/6.1.0/m-a2d35625872c.md): 1 declarations
- [pixie/simd/avx](https://nimble.eu.org/docs/pixie/6.1.0/m-48c68bf9811a.md): 1 declarations
- [pixie/simd/avx2](https://nimble.eu.org/docs/pixie/6.1.0/m-c4529476d24b.md): 15 declarations
- [pixie/simd/neon](https://nimble.eu.org/docs/pixie/6.1.0/m-85ed75464bd1.md): 17 declarations
- [pixie/simd/sse2](https://nimble.eu.org/docs/pixie/6.1.0/m-226ae027660e.md): 18 declarations

## API diff

6.0.0 → 6.1.0: 7 added, 0 removed, 4 changed. [6.0.0](https://nimble.eu.org/docs/pixie/6.0.0/index.md) → [6.1.0](https://nimble.eu.org/docs/pixie/6.1.0/index.md)

```diff
- requires nim >= 1.4.8
- requires chroma >= 0.2.6
- requires zippy >= 0.10.3
- requires nimsimd >= 1.2.4
- requires crunchy >= 0.1.0
+ requires nim >= 2.0.0
+ requires chroma >= 1.0.0
+ requires zippy >= 0.10.16
+ requires nimsimd >= 1.3.2
+ requires crunchy >= 0.1.11
- src/pixie.nim: proc encodeImage(image: Image, fileFormat: FileFormat): string {.raises: [PixieError].}
+ src/pixie.nim: proc encodeImage( image: Image, fileFormat: FileFormat
- src/pixie/fileformats/png.nim: type Png = ref object
  width*, height*, channels*: int
  data*: seq[ColorRGBA]
+ src/pixie/fileformats/png.nim: type Png = ref object
  width*, height*, channels*, bitDepth*: int
  data*: seq[ColorRGBA]
  data16*: seq[ColorRGBA16]
- src/pixie/fileformats/tiff.nim: type Tiff = ref object
  width*, height*: int
  data*: seq[ColorRGBA]
+ src/pixie/fileformats/tiff.nim: type Tiff = ref object
  width*, height*: int
  dataFormat*: TiffDataFormat
  data*: seq[ColorRGBA]
  dataFloat32*: seq[float32]
  dataGray16*: seq[uint16]
  dataGrayInt16*: seq[int16]
- src/pixie/fileformats/tiff.nim: proc convertToImage(tiff: Tiff): Image {.raises: [].}
+ src/pixie/fileformats/tiff.nim: proc convertToImage(tiff: Tiff, min = 0.0f, max = 1.0f): Image {.raises: [].}
+ src/pixie/fileformats/png.nim: type ColorRGBA16 = object
  r*, g*, b*, a*: uint16
+ src/pixie/fileformats/png.nim: proc rgba16(r, g, b, a: uint16): ColorRGBA16 {.inline.}
+ src/pixie/fileformats/tiff.nim: type TiffDataFormat = enum
+ src/pixie/fileformats/tiff.nim: proc decodeTiffDimensions(data: string): ImageDimensions
+ src/pixie/fileformats/tiff.nim: proc readTiffDimensions(filePath: string): ImageDimensions
+ src/pixie/imagebase64.nim: proc encodeBase64(image: Image): string {.raises: [PixieError].}
+ src/pixie/imagebase64.nim: proc decodeBase64(data: string): Image {.raises: [PixieError].}
```
