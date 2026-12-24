# pixie/fileformats/bmp — pixie 6.1.0

[Version index](https://nimble.eu.org/docs/pixie/6.1.0/index.md) · [Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const bmpSignature

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L10) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-e8118a5dd072)

```nim
const bmpSignature = "BM"
```

## proc decodeDib

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L19) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-976006789ed9)

```nim
proc decodeDib( data: pointer, len: int, lpBitmapInfo = false
```

## proc decodeBmp

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L219) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-779d6832598d)

```nim
proc decodeBmp(data: string): Image {.raises: [PixieError].}
```

```text
Decodes bitmap data into an image.
```

## proc decodeBmpDimensions

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L230) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-c8a5afb8b81d)

```nim
proc decodeBmpDimensions( data: pointer, len: int
```

## proc decodeBmpDimensions

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L246) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-1e0f93f115e6)

```nim
proc decodeBmpDimensions( data: string
```

## proc encodeDib

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L252) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-3cb994469f37)

```nim
proc encodeDib(image: Image): string {.raises: [].}
```

```text
Encodes an image into a DIB.
```

## proc encodeBmp

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/fileformats/bmp.nim#L282) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-fcd2c128e4be.html#s-5021c52d2b4b)

```nim
proc encodeBmp(image: Image): string {.raises: [].}
```

```text
Encodes an image into the BMP file format.
```
