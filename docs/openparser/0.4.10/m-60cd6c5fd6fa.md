# openparser/colors/constants — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const Xn

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L10) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-c7b0afbee7ea)

```nim
const Xn = 95.047
```

## const Yn

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L11) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-04101ac692c3)

```nim
const Yn = 100.0
```

## const Zn

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L12) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-609e5694867b)

```nim
const Zn = 108.883
```

## const SRgbToXyz

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L15) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-b70d6d64c2a7)

```nim
const SRgbToXyz = [
```

## const XyzToSrgb

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L20) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-f8b7a2b75920)

```nim
const XyzToSrgb = [
```

## const OklabM1

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L28) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-bb760ab61f16)

```nim
const OklabM1 = [
```

## const OklabM2

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L34) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-44061066565c)

```nim
const OklabM2 = [
```

## const OklabM2Inv

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L39) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-2a613273f6c8)

```nim
const OklabM2Inv = [
```

## const OklabM1Inv

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L44) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-9b4190ffb2e0)

```nim
const OklabM1Inv = [
```

## proc clamp

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L50) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-56c0ae379e0f)

```nim
proc clamp(v, lo, hi: float): float
```

## proc clamp01

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L53) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-653554147dea)

```nim
proc clamp01(v: float): float
```

## proc degToRad

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-eed759ea36a8)

```nim
proc degToRad(d: float): float
```

## proc radToDeg

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L56) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-bb2dd941b838)

```nim
proc radToDeg(r: float): float
```

## proc hueMod

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/colors/constants.nim#L58) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-60cd6c5fd6fa.html#s-31decb13dc93)

```nim
proc hueMod(h: float): float
```
