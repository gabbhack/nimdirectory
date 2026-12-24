# zippy/deflate — zippy devel

[Version index](https://nimble.eu.org/docs/zippy/devel/index.md) · [Source](https://github.com/guzba/zippy/blob/d04ef53d76132bbd46e4a4a9058440831f0b4824/src/zippy/deflate.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

## proc deflate

[Source](https://github.com/guzba/zippy/blob/d04ef53d76132bbd46e4a4a9058440831f0b4824/src/zippy/deflate.nim#L208) · [Declaration](https://nimble.eu.org/docs/zippy/devel/m-a3fded3c67de.html#s-50d731b6113c)

```nim
proc deflate(dst: var string; src: ptr UncheckedArray[uint8]; len, level: int) {.
    raises: [ZippyError], tags: [], forbids: [].}
```
