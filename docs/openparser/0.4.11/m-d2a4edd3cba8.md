# openparser/diff/intraline — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/intraline.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc spansForPair

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/diff/intraline.nim#L31) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-d2a4edd3cba8.html#s-b55d00bc7d12)

```nim
proc spansForPair(aView, bView: ByteView, aStart, aLen, bStart, bLen, maxBytes: int): (seq[DiffSpan], seq[DiffSpan])
```

```text
Byte ranges that changed, for side A and side B.

Two sequences rather than one because the two sides carry different
information: the deleted line's ranges describe what A lost, the inserted
line's describe what B gained, and a caller drawing a line needs the right
one for the side it is drawing.

An empty result on both sides means "no finer detail available", which is
a normal outcome for a line past `maxBytes` and not an error.
```
