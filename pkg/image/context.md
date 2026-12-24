# image

> Pure-Nim image encoders/decoders supporting PNG, JPEG, TIFF, WebP, GIF, OpenEXR, BMP, HEIF/HEIC and RAW formats

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/image.html)

[Repository](https://github.com/nimbase/image) · [Manifest](https://github.com/nimbase/image/blob/HEAD/image.nimble)

## Installation

Nimble: `nimble install image` · Atlas: `atlas use image`

## Metadata

- License: MIT OR Apache-2.0
- Owner: nimbase
- Author: Nimbase Community
- Latest tag: 0.1.1
- Development manifest: 0.1.1
- Requires Nim: >= 2.4.0
- Last commit date: 2026-12-01
- Stars: 8
- Documentation: unavailable

Tags: [port](https://nimble.eu.org/categories/port.md), [png](https://nimble.eu.org/categories/png.md), [jpeg](https://nimble.eu.org/categories/jpeg.md), [tiff](https://nimble.eu.org/categories/tiff.md), [webp](https://nimble.eu.org/categories/webp.md), [gif](https://nimble.eu.org/categories/gif.md), [openexr](https://nimble.eu.org/categories/openexr.md), [bmp](https://nimble.eu.org/categories/bmp.md), [heif](https://nimble.eu.org/categories/heif.md), [heic](https://nimble.eu.org/categories/heic.md), [raw](https://nimble.eu.org/categories/raw.md), [encoder](https://nimble.eu.org/categories/encoder.md), [decoder](https://nimble.eu.org/categories/decoder.md), [simd](https://nimble.eu.org/categories/simd.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.4.0](https://nimble.eu.org/pkg/nim.md)
- [archive >= 0.1.0](https://nimble.eu.org/pkg/archive.md)
- [nimsimd >= 1.3.2](https://nimble.eu.org/pkg/nimsimd.md)
- [buffalo >= 0.1.0](https://nimble.eu.org/pkg/buffalo.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/image/dependents.json)

## API and examples

[README examples (20)](https://nimble.eu.org/examples/image.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/image.json) · [versions](https://nimble.eu.org/api/v1/packages/image/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/image/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/image/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/image/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/image/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=image,libvips,striptease,immaginim)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[image](https://nimble.eu.org/pkg/image.md) | Selected | — | >= 2.4.0 | MIT OR Apache-2.0 | 2026-12-01 | 1
[libvips](https://nimble.eu.org/pkg/libvips.md) | #png | — | >= 2.0.0 | MIT | 2026-09-16 | 0
[striptease](https://nimble.eu.org/pkg/striptease.md) | #tiff | 0.2.0 | >= 2.2.10 | MIT | 2026-10-07 | 0
[immaginim](https://nimble.eu.org/pkg/immaginim.md) | #png | — | >= 1.6.0 | MIT | — | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/nimbase/image/blob/HEAD/README.md)

```text
Pure-Nim image encoders and decoders, no C bindings.

  Deflate via pure pkg/archive library

  nimble install image

  API reference

    

[!NOTE]
This is an LLM-accelerated Nim package, a pure-Nim port of the Rust
image crate (v0.25.9), mirroring its
API (DynamicImage, ImageBuffer, ImageReader, ImageFormat). Zero C
bindings (deflate via pure-Nim pkg/archive); imageops processing
functions are out of scope for v1, with one deliberate exception: a
strict width/height crop (cropImage, no resampling) needed by the JPEG
compression request builder.

[!TIP]
In-depth guides live in docs/.

Features

- Colors: ColorType, ExtendedColorType, Rgb/Rgba/Luma/LumaA pixels, sRGB conversions

- Buffers: ImageBuffer (12 aliases), DynamicImage (12 variants), FlatSamples, SubImage views

- IO: ImageFormat (15 variants), magic-byte guessing, Limits, ImageReader helpers

- Errors: ImageError / ImageResult[T] with decoding, encoding, limits and unsupported kinds

- Converter: decodeImage (any format → DynamicImage), normalizeToRgba8, convertToWebp + fluent toWebp().lossless().crop().encode() — first frame wins for animated/multi-image, 16-bit/float auto-downconvert, max 16384px

Codec support (o = decode, w = encode):

- BMP: o+w — 1/4/8-bit palette, 16-bit bitfields, 24/32-bit, RLE4/RLE8

- EXR: o+w — scanline NONE/RLE/ZIP/ZIPS/PXR24/B44/B44A/PIZ/DWAA/DWAB, half/float/uint to 32F; tiled/multipart unsupported

- Farbfeld: o+w — Rgba16

- GIF: o+w — animation, disposal, interlace, loop count, LZW

- HDR: o+w — Radiance RGBE, flat + new/old RLE

- ICO: o+w — PNG and BMP payloads, AND-mask transparency

- JPEG: o+w — baseline + progressive (SOF2) DCT decode, 4:4:4/4:2:0, quality 1–100; baseline encoder with optional optimized Huffman tables + fluent compress().crop().encode() API and strict cropImage (all 12 DynamicImage variants)

- PNG: o+w — all color types, 1/2/4/8/16-bit, all 5 filters, Adam7, tRNS

- PNM: o+w — P1–P6 plus PAM; writer emits P5/P6

- QOI: o+w — full op-index/run/diff/luma/rgb/rgba codec

- TGA: o+w — raw/RLE, colormaps, 15-bit, orientation

- TIFF: o+w — strips/tiles, chunky/planar, None/LZW/Deflate/PackBits, YCbCr/CMYK/palette

- WebP: o+w — lossless VP8L (LZ77 + color-cache encoder with predictor, subtract-green, per-block color and meta-Huffman transforms) + lossy VP8 keyframe decode (bit-exact vs dwebp, fancy upsampling) and encode (quality 1–100) + VP8X lossy transparency (ALPH raw/VP8L, exact alpha); animation unsupported

- AVIF: color math only (BT.601/709/2020 YCbCr, YCgCo-Re); AV1 bitstream unsupported

- HEIF/HEIC: o+w — ISOBMFF container + uncompressed (unci v0/v1, 8/16-bit, incl. tiled tile-component) + JPEG-in-HEIF + iden/grid/iovl (8/16-bit mono/RGB/RGBA) + irot/imir/clap/iscl + thumbnails/aux/groups/Exif/mime + tiled iloc construction-1/2 + timed pict sequences (unci v0/v1 / jpeg, incl. fragmented moof) + EVC brand passthrough; HEVC/VVC/AVC/EVC/JPEG2000 pixels unsupported (extractors only)

Not ported (out of scope): imageops processing functions, rayon parallelism.

Examples

All codecs return ImageResult[T] — check .ok, then use .value:

import image

let res = decodePng(bytes)
if res.ok:
  echo res.value.dimensions()

BMP

let img = RgbImage(width: 2, height: 2, pixels: px)
let enc = encodeBmpRgb8(img)      # 24-bit BI_RGB
let dec = decodeBmp(enc)          # ImageResult[DynamicImage]

EXR

let img = DynamicImage(kind: dkRgb32F, rgb32f: Rgb32FImage(
  width: 2, height: 1, pixels: px))
let enc = encodeExr(img)          # ZIP scanlines
let dec = decodeExr(enc.value)    # Rgb32F back

Farbfeld

let enc = encodeFarbfeld(img)     # Rgba16Image -> seq[uint8]
let dec = decodeFarbfeld(enc)     # ImageResult[Rgba16Image]

GIF

let enc = encodeGif(@[frame0, frame1], 2, 2, palette, @[10'u16, 20'u16])
let gif = decodeGif(enc).value    # frames, delays, loop count
let rgba = gifFrameToRgba(gif, 0) # first frame as RgbaImage

HDR

let enc = encodeHdr(img)          # Rgb32FImage -> Radiance RGBE
let dec = decodeHdr(enc.value)    # ImageResult[Rgb32FImage]

ICO

let enc = encodeIco(@[img])       # PNG-compressed entries
let dec = decodeIco(enc.value)    # largest entry wins

JPEG

let enc = encodeJpeg(img, 90)              # quality 1..100, 4:2:0 default
let enc2 = encodeJpeg(img, 95, subsample = false)  # 4:4:4
let enc3 = encodeJpeg(img, 75, optimize = true)    # smaller optimal Huffman tables
let dec = decodeJpeg(enc.value)   # baseline DCT
let req = img.compress(50).crop(300, 300, 20, 20).encode()  # fluent: strict crop + encode
let opt = img.compress(90).subsampled(false).optimized().encode()
let c = cropImage(img, 0, 0, 20, 20)  # strict, variant-preserving; 8-bit inputs only for JPEG

JPEG 2000

let raw = decodeJ2kRaw(bytes)  # raw codestream (.j2k)
let jp2 = decodeJp2(bytes)      # JP2 container; both -> DynamicImage

Decode-only (lossless 5/3 + RCT and lossy 9/7, legacy + HTJ2K); no encoder.

JPEG XS

let img = decodeJxs(bytes)          # bare codestream or .jxs file -> DynamicImage
let enc = encodeJxsGray8(w, h, px)  # lossless; also encodeJxsRgb8/Yuv8/Gray16
let fxs = writeJxsFile(enc.value)   # wrap a codestream in a .jxs file

Lossless + lossy stills (gray/RGB(A) via RCT, CFA via Star-Tetrix,
YCbCr 444/422/420; NL 1–8, all quantizers, NLT quad/extended,
CWD-suppressed comps, per-band WGT incl. Annex H tables, .jxs box +
CICP, verified profile/level/CBR signalling, exact-size CBR, mixed
depths via decodeJxsComponents).

PNG

let img = DynamicImage(kind: dkRgb8, rgb8: rgb)
let enc = encodePng(img)          # filter None + deflate
let dec = decodePng(enc.value)    # validates CRC, unfilters, deinterlaces

PNM

let enc = encodePnmRgb8(img)      # P6 binary
let enc2 = encodePnmGray8(gray)   # P5 binary
let dec = decodePnm(enc)          # P1-P7 -> DynamicImage

QOI

let enc = encodeQoi(img)          # RgbaImage, auto channels
let dec = decodeQoi(enc)          # ImageResult[RgbaImage]

TGA

let enc = encodeTgaRgb8(img)      # uncompressed, top-left origin
let enc2 = encodeTgaRgba8(rgba)
let dec = decodeTga(enc)          # handles RLE, colormaps, orientation

TIFF

let enc = encodeTiff(img)         # little-endian, single strip
let dec = decodeTiff(enc.value)   # first page -> DynamicImage
let pages = decodeTiffAll(bytes)  # multi-page -> seq[DynamicImage]

WebP

let enc = encodeWebp(img)         # lossless VP8L
let dec = decodeWebp(enc.value)   # opaque -> Rgb8, alpha -> Rgba8

Converter (any format → WebP)

let any = decodeImage(bytes)      # magic-byte sniffed, first frame wins
let webp = convertToWebp(bytes, quality = 75)      # lossy (default)
let exact = convertToWebp(bytes, lossless = true)  # pixel-exact VP8L
let req = img.toWebp(90).crop(0, 0, 20, 20).encode()  # fluent + strict crop
let small = img.toWebp(75).lossless().encode()

16-bit maps exactly (v div 257), float clamps [0,1] (no tone mapping
in v1). CLI: examples/webp_convert (webp_convert input output [--quality N] [--lossless]).

AVIF

let (y, u, v) = rgbToYuvPixel(255, 0, 0, ymBT709, yrFull)
let (r, g, b) = yuvToRgbPixel(y, u, v, ymBT709, yrFull)
let (yy, cg, co) = ycgcoReForward(255, 0, 0)   # lossless round-trip pair
let (r2, g2, b2) = ycgcoReInverse(yy, cg, co)
let img = yuv420ToRgb(yPlane, uPlane, vPlane, w, h, ymBT601, yrFull)

HEIF/HEIC

let dec = decodeHeif(bytes)   # primary still -> DynamicImage
let dec2 = decodeHeic(bytes)  # alias (HEIC = HEVC-branded HEIF)
let raw = extractJ2kCodestream(bytes)  # raw codestream for external decoders
let enc = encodeHeif(img).value          # uncompressed still
let encJ = encodeHeifJpeg(img, 90).value # JPEG-in-HEIF
let coll = writeCollection(myCollection).value # thumbs/aux/grid/iovl/groups/tiling/idat/EVC
let heifSeq = writeHeifSequence(frames, hikUnc).value # timed pict sequence
let mv = heifMovieInfo(heifSeq).value        # tracks/samples
let fr0 = decodeHeifSequenceSample(heifSeq, 0, 0).value

Format detection

let (found, fmt) = guessFormat(bytes)  # magic-byte sniffing
let f = fromExtension("png")           # (found, fmtPng)
let m = fromMimeType("image/jpeg")     # (found, fmtJpeg)

Roadmap

-  Core: colors, buffers, DynamicImage, format detection, limits, errors

-  Shared: archive library inflate/deflate/CRC32, pure-Nim LZW (GIF/TIFF)

-  BMP (palette, bitfields, RLE4/RLE8)

-  EXR scanline subset (NONE/RLE/ZIP/ZIPS, half/float/uint)

-  Farbfeld

-  GIF (animation, interlace, loop count)

-  HDR (flat + new/old RLE)

-  ICO (PNG + BMP payloads, AND mask)

-  JPEG baseline (DCT, 4:4:4/4:2:2/4:2:0, encoder with quality 1–100, optimized Huffman, fluent compress/crop API)

-  PNG (all color types, filters, Adam7, tRNS, CRC)

-  PNM (P1–P6 + PAM)

-  QOI (full opcode set)

-  TGA (raw/RLE, colormaps, orientation)

-  TIFF (strips/tiles, 4 compressions, YCbCr/CMYK/palette)

-  WebP lossless VP8L (LZ77 + predictor/sub-green/color/meta-Huffman; validated vs dwebp — still open: palette transform, LZ77 parse quality vs cwebp on photos, adaptive block sizes, cache tuning)

-  AVIF color math (BT.601/709/2020 YCbCr, YCgCo-Re)

-  JPEG progressive (SOF2) decode (spectral selection + successive approximation; encoder stays baseline-only)

-  WebP lossy VP8 keyframe decode (bit-exact vs dwebp)

-  EXR PIZ/PXR24/B44/DWAA/DWAB scanline (decode bit-exact vs reference; PIZ/PXR24/B44 encode byte-identical; DWA AC/DC values byte-identical, decoded pixels bit-exact — only deflate bytes differ by impl)

-  EXR tiled/multipart

-  AVIF bitstream (requires an AV1 decoder)

-  HEIF/HEIC stills: container + uncompressed + JPEG-in-HEIF + grids/overlays/iden + thumbnails/aux/groups/Exif/mime + writer (HEVC/VVC/AVC/EVC/JPEG2000 passthrough only — no pure-Nim video/wavelet decoders)

-  JPEG XL (jxl)

-  JPEG 2000 (jp2): decoder codec only

-  JPEG XS (jxs): lossless + lossy-Q stills (gray/RGB(A)/CFA/YCbCr 444/422/420, NL 1-8, NLT quad/extended, CWD, per-band WGT incl. Annex H tables, .jxs box + CICP, verified profile/level/CBR signalling, exact-size CBR, mixed depths via components API; decode pixel-exact at uniform depths)

- raw codestream + JP2 container → DynamicImage (lossless 5/3 + RCT and lossy 9/7; legacy + HTJ2K code-blocks)

- no encoder; no subsampling/palettes/packed headers (clean Unsupported)

-  HEIF sequences/timed pict tracks (unci v0/v1 / jpeg, incl. fragmented moof), tiled iloc construction-1/2 + tiled uncC (clean-room TL profile), EVC brand

-  RAW (a family of formats, not one codec; often requires camera-specific metadata and processing)

-  SIMD: PNG unfilter rows (all 5 filters — Up parallel, Sub doubling-prefix, Average/Paeth frontier rounds; bpp 1/2 Average/Paeth + bpp-3 Paeth stay scalar where measured slower), JPEG IDCT/FDCT, YCbCr row batch via nimsimd (runtime auto-dispatch SSE2/AVX2/NEON, bit-identical scalar fallback; -ffp-contract=off)

-  imageops processing functions (blur, resize, rotate — excluded from v1)

❤ Contributions & Support

- 🐛 Found a bug? Create a new Issue

- 👋 Wanna help? Fork it!

🎩 License

MIT license | Nim Community.
```
