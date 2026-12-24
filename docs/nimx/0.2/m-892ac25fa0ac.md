# nimx/write\_image\_impl — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/write_image_impl.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc stbi\_write\_png

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/write_image_impl.nim#L1551) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-892ac25fa0ac.html#s-1a63f3496e10)

```nim
proc stbi_write_png(filename: cstring, w, h, comp: cint, data: pointer, stride_in_bytes: cint): cint
```

## proc stbi\_write\_bmp

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/write_image_impl.nim#L1554) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-892ac25fa0ac.html#s-4ab4a19e63d5)

```nim
proc stbi_write_bmp(filename: cstring, w, h, comp: cint, data: pointer): cint
```

## proc stbi\_write\_tga

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/write_image_impl.nim#L1557) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-892ac25fa0ac.html#s-19feb94296fb)

```nim
proc stbi_write_tga(filename: cstring, w, h, comp: cint, data: pointer): cint
```

## proc stbi\_write\_hdr

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/write_image_impl.nim#L1560) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-892ac25fa0ac.html#s-152be044c434)

```nim
proc stbi_write_hdr(filename: cstring, w, h, comp: cint, data: pointer): cint
```
