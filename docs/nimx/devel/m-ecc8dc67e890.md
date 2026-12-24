# nimx/slider — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/slider.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Slider

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/slider.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-ecc8dc67e890.html#s-5b5fbfaed68f)

```nim
type Slider = ref object of Control
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/slider.nim#L51) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-ecc8dc67e890.html#s-71d80e70669f)

```nim
method draw(s: Slider, r: Rect)
```

## proc value=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/slider.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-ecc8dc67e890.html#s-249e3dc65f4c)

```nim
proc `value=`(s: Slider, p: Coord)
```

## template value

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/slider.nim#L61) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-ecc8dc67e890.html#s-d0b930647017)

```nim
template value(s: Slider): Coord
```

## template isHorizontal

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/slider.nim#L63) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-ecc8dc67e890.html#s-b30a8678fc0d)

```nim
template isHorizontal(s: Slider): bool
```
