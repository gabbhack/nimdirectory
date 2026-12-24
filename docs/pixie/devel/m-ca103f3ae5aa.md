# pixie/fileformats/gif — pixie devel

[Version index](https://nimble.eu.org/docs/pixie/devel/index.md) · [Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const gifSignatures

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim#L6) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-ca103f3ae5aa.html#s-2a2f2a054ebb)

```nim
const gifSignatures = @["GIF87a", "GIF89a"]
```

## type Gif

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim#L9) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-ca103f3ae5aa.html#s-91803ffacdb5)

```nim
type Gif = ref object
  frames*: seq[Image]
  intervals*: seq[float32]
  duration*: float32
```

## proc decodeGif

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim#L25) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-ca103f3ae5aa.html#s-5fdfeced239a)

```nim
proc decodeGif(data: string): Gif {.raises: [PixieError].}
```

```text
Decodes GIF data.
```

## proc decodeGifDimensions

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim#L388) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-ca103f3ae5aa.html#s-d64df7dad7d2)

```nim
proc decodeGifDimensions( data: pointer, len: int
```

## proc decodeGifDimensions

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim#L407) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-ca103f3ae5aa.html#s-4310eda35081)

```nim
proc decodeGifDimensions( data: string
```

## proc newImage

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/fileformats/gif.nim#L412) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-ca103f3ae5aa.html#s-985647b78411)

```nim
proc newImage(gif: Gif): Image {.raises: [].}
```
