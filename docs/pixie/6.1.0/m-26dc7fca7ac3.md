# pixie/internal — pixie 6.1.0

[Version index](https://nimble.eu.org/docs/pixie/6.1.0/index.md) · [Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template currentExceptionAsPixieError

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L3) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-8962f53fa5f1)

```nim
template currentExceptionAsPixieError(): untyped
```

```text
Gets the current exception and returns it as a PixieError with stack trace.
```

## template failUnsupportedBlendMode

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L8) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-a15c5d75c5e5)

```nim
template failUnsupportedBlendMode(blendMode: BlendMode)
```

## proc gaussianKernel

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L17) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-623437b7b99f)

```nim
proc gaussianKernel(radius: int): seq[uint16] {.raises: [].}
```

```text
Compute lookup table for 1d Gaussian kernel.
Values are [0, 255] * 256.
```

## proc intersectsInside

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L36) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-df3d5267ddab)

```nim
proc intersectsInside(a, b: Segment, at: var Vec2): bool {.inline.}
```

```text
Checks if the a segment intersects b segment (excluding endpoints).
If it returns true, at will have point of intersection
```

## template getUncheckedArray

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L50) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-abd7d9d3a3c8)

```nim
template getUncheckedArray( image: Image, x, y: int
```

## proc fillUnsafe

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L55) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-cd08c4f608a2)

```nim
proc fillUnsafe( data: var seq[ColorRGBX], color: SomeColor, start, len: int
```

## proc toStraightAlpha

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L76) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-56a1b7d96efa)

```nim
proc toStraightAlpha(data: var seq[ColorRGBA | ColorRGBX]) {.raises: [].}
```

```text
Converts an image from premultiplied alpha to straight alpha.
This is expensive for large images.
```

## proc toPremultipliedAlpha

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L86) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-8483d2157d69)

```nim
proc toPremultipliedAlpha( data: var seq[ColorRGBA | ColorRGBX]
```

## proc isOpaque

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/internal.nim#L98) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-26dc7fca7ac3.html#s-27f7a85b317d)

```nim
proc isOpaque(data: var seq[ColorRGBX], start, len: int): bool {.hasSimd.}
```
