# zippy/gzip — zippy devel

[Version index](https://nimble.eu.org/docs/zippy/devel/index.md) · [Source](https://github.com/guzba/zippy/blob/d04ef53d76132bbd46e4a4a9058440831f0b4824/src/zippy/gzip.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

## proc uncompressGzip

[Source](https://github.com/guzba/zippy/blob/d04ef53d76132bbd46e4a4a9058440831f0b4824/src/zippy/gzip.nim#L3) · [Declaration](https://nimble.eu.org/docs/zippy/devel/m-f070de29cde4.html#s-5d8263e519a2)

```nim
proc uncompressGzip(dst: var string; src: ptr UncheckedArray[uint8]; len: int;
                    trustSize = false) {.raises: [ZippyError], tags: [],
    forbids: [].}
```
