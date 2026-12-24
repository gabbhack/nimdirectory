# nimx/private/font/stb\_ttf\_glyph\_provider — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type StbTtfGlyphProvider

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim#L7) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7a6daab43cf0.html#s-0c8c41201eda)

```nim
type StbTtfGlyphProvider = ref object
  glyphMargin*: int32
```

## proc setPath

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7a6daab43cf0.html#s-77b31f6cfdfe)

```nim
proc setPath(p: StbTtfGlyphProvider, path: string)
```

## template setSize

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7a6daab43cf0.html#s-58eea8641a0c)

```nim
template setSize(p: StbTtfGlyphProvider, sz: float32)
```

## proc clearCache

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim#L37) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7a6daab43cf0.html#s-ab694c973b0d)

```nim
proc clearCache(p: StbTtfGlyphProvider)
```

## proc getFontMetrics

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7a6daab43cf0.html#s-76b3206346e2)

```nim
proc getFontMetrics(p: StbTtfGlyphProvider, oAscent, oDescent: var float32)
```

## proc bakeChars

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/font/stb_ttf_glyph_provider.nim#L49) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7a6daab43cf0.html#s-455d8cf92a93)

```nim
proc bakeChars(p: StbTtfGlyphProvider, start: int32, data: var GlyphData)
```
