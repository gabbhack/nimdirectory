# pixie 6.0.0 API

Reference: [pixie](https://nimble.eu.org/docs/pixie/6.0.0/) · source · 404 indexed declarations

Commit: 6d47166df0c89c91be4e712734f78af24c4d8361 · Compiler: unknown · Coverage: 41%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/pixie.nim(1, 8) Error: cannot open file: bumpy
```

## Declared requirements

```text
nim >= 1.4.8
vmath >= 3.0.0
chroma >= 0.2.6
zippy >= 0.10.3
flatty >= 0.3.4
nimsimd >= 1.2.4
bumpy >= 1.1.3
crunchy >= 0.1.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [pixie](https://nimble.eu.org/docs/pixie/6.0.0/m-d540de35a4b3.md): 11 declarations
- [pixie/blends](https://nimble.eu.org/docs/pixie/6.0.0/m-f8838e17ae01.md): 22 declarations
- [pixie/common](https://nimble.eu.org/docs/pixie/6.0.0/m-2777dbb183e3.md): 11 declarations
- [pixie/contexts](https://nimble.eu.org/docs/pixie/6.0.0/m-17c0bc1ece34.md): 86 declarations
- [pixie/fileformats/bmp](https://nimble.eu.org/docs/pixie/6.0.0/m-fcd2c128e4be.md): 7 declarations
- [pixie/fileformats/gif](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.md): 6 declarations
- [pixie/fileformats/jpeg](https://nimble.eu.org/docs/pixie/6.0.0/m-87ed599b246e.md): 4 declarations
- [pixie/fileformats/png](https://nimble.eu.org/docs/pixie/6.0.0/m-3d16d9d5a717.md): 11 declarations
- [pixie/fileformats/ppm](https://nimble.eu.org/docs/pixie/6.0.0/m-2ad8879fce87.md): 5 declarations
- [pixie/fileformats/qoi](https://nimble.eu.org/docs/pixie/6.0.0/m-e1143201af76.md): 10 declarations
- [pixie/fileformats/svg](https://nimble.eu.org/docs/pixie/6.0.0/m-f800245b76cf.md): 6 declarations
- [pixie/fileformats/tiff](https://nimble.eu.org/docs/pixie/6.0.0/m-48a279ea1c7b.md): 5 declarations
- [pixie/fontformats/opentype](https://nimble.eu.org/docs/pixie/6.0.0/m-8e8a1118f04b.md): 26 declarations
- [pixie/fontformats/svgfont](https://nimble.eu.org/docs/pixie/6.0.0/m-c97268119d2f.md): 6 declarations
- [pixie/fonts](https://nimble.eu.org/docs/pixie/6.0.0/m-c003f71113ef.md): 43 declarations
- [pixie/images](https://nimble.eu.org/docs/pixie/6.0.0/m-0d20c00c8691.md): 32 declarations
- [pixie/internal](https://nimble.eu.org/docs/pixie/6.0.0/m-26dc7fca7ac3.md): 9 declarations
- [pixie/paints](https://nimble.eu.org/docs/pixie/6.0.0/m-cf813d0bff1a.md): 9 declarations
- [pixie/paths](https://nimble.eu.org/docs/pixie/6.0.0/m-aeb6e38eb78f.md): 43 declarations
- [pixie/simd](https://nimble.eu.org/docs/pixie/6.0.0/m-a2d35625872c.md): 1 declarations
- [pixie/simd/avx](https://nimble.eu.org/docs/pixie/6.0.0/m-48c68bf9811a.md): 1 declarations
- [pixie/simd/avx2](https://nimble.eu.org/docs/pixie/6.0.0/m-c4529476d24b.md): 15 declarations
- [pixie/simd/neon](https://nimble.eu.org/docs/pixie/6.0.0/m-85ed75464bd1.md): 17 declarations
- [pixie/simd/sse2](https://nimble.eu.org/docs/pixie/6.0.0/m-226ae027660e.md): 18 declarations

## API diff

6.0.0 → devel: 45 added, 0 removed, 4 changed. [6.0.0](https://nimble.eu.org/docs/pixie/6.0.0/index.md) → [devel](https://nimble.eu.org/docs/pixie/devel/index.md)

```diff
- requires nim >= 1.4.8
- requires chroma >= 0.2.6
- requires zippy >= 0.10.3
- requires nimsimd >= 1.2.4
- requires crunchy >= 0.1.0
+ requires nim >= 2.0.0
+ requires chroma >= 1.0.0
+ requires https://github.com/treeform/zippy#head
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
+ src/pixie/fileformats/webp.nim: const WebpRiffSignature = "RIFF"
+ src/pixie/fileformats/webp.nim: const WebpSignature = "WEBP"
+ src/pixie/fileformats/webp.nim: const WebpVp8Signature = "VP8 "
+ src/pixie/fileformats/webp.nim: const WebpVp8LSignature = "VP8L"
+ src/pixie/fileformats/webp.nim: const WebpVp8XSignature = "VP8X"
+ src/pixie/fileformats/webp.nim: const WebpAlphaSignature = "ALPH"
+ src/pixie/fileformats/webp.nim: const WebpAnimSignature = "ANIM"
+ src/pixie/fileformats/webp.nim: const WebpAnimFrameSignature = "ANMF"
+ src/pixie/fileformats/webp.nim: const WebpIccpSignature = "ICCP"
+ src/pixie/fileformats/webp.nim: const WebpExifSignature = "EXIF"
+ src/pixie/fileformats/webp.nim: const WebpXmpSignature = "XMP "
+ src/pixie/fileformats/webp.nim: type WebpCompression = enum
+ src/pixie/fileformats/webp.nim: type WebpChunkKind = enum
+ src/pixie/fileformats/webp.nim: type WebpAlphaInfo = object
  compressionMethod*, filterMethod*, preprocessing*: int
+ src/pixie/fileformats/webp.nim: type WebpChunkInfo = object
  kind*: WebpChunkKind
  fourcc*: string
  offset*, size*: int
+ src/pixie/fileformats/webp.nim: type WebpInfo = ref object
  width*, height*: int
  fileSize*: int
  compression*: WebpCompression
  chunks*: seq[WebpChunkInfo]
  hasVp8X*, hasAlpha*, hasIccp*, hasExif*, hasXmp*, hasAnimation*: bool
  losslessAlpha*: bool
  vp8Version*: int
  vp8ShowFrame*: bool
  vp8Offset*, vp8Size*: int
  vp8LOffset*, vp8LSize*: int
  alphaOffset*, alphaSize*: int
  iccpOffset*, iccpSize*: int
  exifOffset*, exifSize*: int
  xmpOffset*, xmpSize*: int
  alphaInfo*: WebpAlphaInfo
  backgroundColor*: ColorRGBA
  loopCount*, frameCount*: int
+ src/pixie/fileformats/webp.nim: proc decodeWebpInfo(data: string): WebpInfo {.raises: [PixieError].}
+ src/pixie/fileformats/webp.nim: proc decodeWebpInfo( data: pointer, len: int
+ src/pixie/fileformats/webp.nim: proc decodeWebpDimensions( data: string
+ src/pixie/fileformats/webp.nim: proc decodeWebpDimensions( data: pointer, len: int
+ src/pixie/fileformats/webp.nim: proc decodeWebp(data: string): Image {.raises: [PixieError].}
+ src/pixie/fileformats/webp_vp8_tables.nim: type Vp8TokenProbTables = array[4, array[8, array[3, array[11, uint8]]]]
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8SegmentIdTree = [2, 4, 0, -1, -2, -3]
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8KeyframeYModeTree = [-4, 2, 4, 6, 0, -1, -2, -3]
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8KeyframeYModeProbs = [145.uint8, 156, 163, 128]
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8KeyframeBpredModeTree = [
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8KeyframeBpredModeProbs: array[10, array[10, array[9, uint8]]] =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8KeyframeUvModeTree = [0, 2, -1, 4, -2, -3]
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8KeyframeUvModeProbs = [142.uint8, 114, 183]
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8CoeffUpdateProbs: Vp8TokenProbTables =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8CoeffProbs: Vp8TokenProbTables =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8DctTokenTree = [
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8ProbDctCat: array[6, array[12, uint8]] =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8DctCatBase: array[6, uint8] =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8CoeffBands: array[16, uint8] =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8DcQuant: array[128, int16] =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8AcQuant: array[128, int16] =
+ src/pixie/fileformats/webp_vp8_tables.nim: const Vp8Zigzag: array[16, uint8] =
+ src/pixie/imagebase64.nim: proc encodeBase64(image: Image): string {.raises: [PixieError].}
+ src/pixie/imagebase64.nim: proc decodeBase64(data: string): Image {.raises: [PixieError].}
```
