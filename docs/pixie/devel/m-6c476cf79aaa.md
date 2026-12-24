# pixie/fileformats/webp — pixie devel

[Version index](https://nimble.eu.org/docs/pixie/devel/index.md) · [Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const WebpRiffSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L7) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-e4d9ec83d7bf)

```nim
const WebpRiffSignature = "RIFF"
```

## const WebpSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L8) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-488292251962)

```nim
const WebpSignature = "WEBP"
```

## const WebpVp8Signature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L9) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-05e7239106eb)

```nim
const WebpVp8Signature = "VP8 "
```

## const WebpVp8LSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L10) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-ea34315959b2)

```nim
const WebpVp8LSignature = "VP8L"
```

## const WebpVp8XSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L11) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-5239115a4011)

```nim
const WebpVp8XSignature = "VP8X"
```

## const WebpAlphaSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L12) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-2f19c77867c2)

```nim
const WebpAlphaSignature = "ALPH"
```

## const WebpAnimSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L13) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-8895b49e565c)

```nim
const WebpAnimSignature = "ANIM"
```

## const WebpAnimFrameSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L14) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-1518704e46ba)

```nim
const WebpAnimFrameSignature = "ANMF"
```

## const WebpIccpSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L15) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-facab0a71dc1)

```nim
const WebpIccpSignature = "ICCP"
```

## const WebpExifSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L16) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-b2c27f04e690)

```nim
const WebpExifSignature = "EXIF"
```

## const WebpXmpSignature

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L17) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-3cbaaddf41b7)

```nim
const WebpXmpSignature = "XMP "
```

## type WebpCompression

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L20) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-61d4ef306aac)

```nim
type WebpCompression = enum
```

## type WebpChunkKind

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L25) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-7e8de94d1d79)

```nim
type WebpChunkKind = enum
```

## type WebpAlphaInfo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L37) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-f71f93a9715a)

```nim
type WebpAlphaInfo = object
  compressionMethod*, filterMethod*, preprocessing*: int
```

## type WebpChunkInfo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L40) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-c4c157d6c90d)

```nim
type WebpChunkInfo = object
  kind*: WebpChunkKind
  fourcc*: string
  offset*, size*: int
```

## type WebpInfo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L45) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-f1b80fd01dc7)

```nim
type WebpInfo = ref object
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
```

```text
Parsed WebP container and bitstream header information.
```

## proc decodeWebpInfo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L2713) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-77ad23041d42)

```nim
proc decodeWebpInfo(data: string): WebpInfo {.raises: [PixieError].}
```

```text
Decodes WebP container and image-header information.
```

## proc decodeWebpInfo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L2795) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-2c9d354cc8cf)

```nim
proc decodeWebpInfo( data: pointer, len: int
```

## proc decodeWebpDimensions

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L2805) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-8c65d8f257b7)

```nim
proc decodeWebpDimensions( data: string
```

## proc decodeWebpDimensions

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L2813) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-dbd42155da50)

```nim
proc decodeWebpDimensions( data: pointer, len: int
```

## proc decodeWebp

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/webp.nim#L2821) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-6c476cf79aaa.html#s-995f83b79488)

```nim
proc decodeWebp(data: string): Image {.raises: [PixieError].}
```

```text
Decodes a WebP image.
```
