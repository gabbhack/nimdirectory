# pixie/fileformats/gif — pixie 6.0.0

[Version index](https://nimble.eu.org/docs/pixie/6.0.0/index.md) · [Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const gifSignatures

[Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim#L6) · [Declaration](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.html#s-2a2f2a054ebb)

```nim
const gifSignatures = @["GIF87a", "GIF89a"]
```

## type Gif

[Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim#L9) · [Declaration](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.html#s-91803ffacdb5)

```nim
type Gif = ref object
  frames*: seq[Image]
  intervals*: seq[float32]
  duration*: float32
```

## proc decodeGif

[Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim#L25) · [Declaration](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.html#s-5fdfeced239a)

```nim
proc decodeGif(data: string): Gif {.raises: [PixieError].}
```

```text
Decodes GIF data.
```

## proc decodeGifDimensions

[Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim#L381) · [Declaration](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.html#s-e9de11d8b2b5)

```nim
proc decodeGifDimensions( data: pointer, len: int
```

## proc decodeGifDimensions

[Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim#L400) · [Declaration](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.html#s-36c2bdf9bc7d)

```nim
proc decodeGifDimensions( data: string
```

## proc newImage

[Source](https://github.com/treeform/pixie/blob/6d47166df0c89c91be4e712734f78af24c4d8361/src/pixie/fileformats/gif.nim#L405) · [Declaration](https://nimble.eu.org/docs/pixie/6.0.0/m-ca103f3ae5aa.html#s-eb2ae83b9c57)

```nim
proc newImage(gif: Gif): Image {.raises: [].}
```
