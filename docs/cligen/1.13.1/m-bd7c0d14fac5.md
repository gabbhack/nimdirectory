# cligen/colorScl — cligen 1.13.1

[Version index](https://nimble.eu.org/docs/cligen/1.13.1/index.md) · [Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

## type UnitR

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L5) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-98487c3fbb24)

```nim
UnitR = range[0.0 .. 1.0]
```

## type Color3

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L6) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-85f745adfef1)

```nim
Color3 = (UnitR, UnitR, UnitR)
```

## type Scale

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L7) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-9ce5f8731941)

```nim
Scale = enum
  sGray = "gray",           ## Grey scale black -> white
  sHue = "hue",             ## Ancient HSV system "everyone" knows
  sWLen = "wLen",           ## Close to a physical spectrum/rainbow
  sPm3D = "pm3d",           ## Popularized by OS/2PresMgr | Gnuplot
  sViridis = "viridis"       ## Very popular, maps well to gray outs
```

## proc hsv2rgb

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L15) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-a63fb8f344fb)

```nim
proc hsv2rgb(hsv: Color3): Color3 {.raises: [], tags: [], forbids: [].}
```

```text
Convert from hue-saturation-value to red-green-blue color system.
```

## proc rgb

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L58) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-b9ac97fa43d7)

```nim
proc rgb(x: UnitR; scale = sWLen; sat = UnitR(0.7); val = UnitR(0.9)): Color3 {.
    raises: [], tags: [], forbids: [].}
```

```text
Map x to RGB for a variety of false color scales as specified by `scale`. Parameters `sat` & `val` may be ignored depending upon `scale`.
```

## proc scaledCompon

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L69) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-0f5b691a6f17)

```nim
proc scaledCompon(x: float; lim: range[4 .. 1024] = 256): int {.raises: [],
    tags: [], forbids: [].}
```

## proc hex

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L72) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-d958366aa6a9)

```nim
proc hex(rgb: Color3; lim: range[5 .. 1024] = 256): string {.raises: [],
    tags: [], forbids: [].}
```

```text
Produce a string RGB RRGGBB or RRRGGGBBB of hex RedGreenBlue as needed. This is useful for HTML|X11 color specification even w/10-bit HDR color.
```

## proc ttc

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L81) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-ce9cbe438db0)

```nim
proc ttc(rgb: Color3; lim: range[5 .. 1024] = 256): string {.raises: [],
    tags: [], forbids: [].}
```

```text
Produce decimal R;G;B string for a Terminal True Color specification.
```

## proc xt256

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L87) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-785b76956d4f)

```nim
proc xt256(rgb: Color3; lim: range[5 .. 1024] = 256): string {.raises: [],
    tags: [], forbids: [].}
```

```text
Produce decimal string for xterm-256 666 color cube specification.
```

## proc parseColorScl

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L95) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-6ae4c9eb46de)

```nim
proc parseColorScl(s: MSlice | openArray[char] | string;
                   nParsed: var int = doNotUse): Color3
```

```text
Parse color scale like `<sclNmPfx>FLOAT[,..]` where <sclNmPfx> is the first letter of a scale name, FLOAT is 0..1 scale, & `[,..]` are optional params. `nParse` gets number of chars handled.  An eg. good spec is: "w.3,.7,.65" for 30% wLen at 70% saturation, 65% value. { Yes, this could be fancier. }
```

## const helpColorScl

[Source](https://github.com/c-blake/cligen/blob/110228e1be4fdf7b0deda80391dacc797d17e1c2/cligen/colorScl.nim#L117) · [Declaration](https://nimble.eu.org/docs/cligen/1.13.1/m-bd7c0d14fac5.html#s-6124e7b23eed)

```nim
helpColorScl = "{fbu}sNAME<0.-1>[,..]: element of NAME: viridis hue[,s,v] wLen[,s,v] gray pm3d"
```
