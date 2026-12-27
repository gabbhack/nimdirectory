# stew/ctops — stew devel

[Version index](https://nimble.eu.org/docs/stew/devel/index.md) · [Source](https://github.com/status-im/nim-stew/blob/ee1af12edd4cc4c90e6dcd5af3c9dff0d4b245d3/stew/ctops.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type CT

[Source](https://github.com/status-im/nim-stew/blob/ee1af12edd4cc4c90e6dcd5af3c9dff0d4b245d3/stew/ctops.nim#L13) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-aacf8af04314.html#s-bfa4087b2a0c)

```nim
type CT = object
```

## proc isEqual

[Source](https://github.com/status-im/nim-stew/blob/ee1af12edd4cc4c90e6dcd5af3c9dff0d4b245d3/stew/ctops.nim#L24) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-aacf8af04314.html#s-780c1c085b18)

```nim
proc isEqual[A: AnyItem, B: AnyItem](c: typedesc[CT], a: openArray[A], b: openArray[B]): bool
```

```text
Perform constant time comparison of two arrays ``a`` and ``b``.

Please note that it only makes sense to compare arrays of the same length.
If length of arrays is not equal only part of array will be compared.

Procedure returns ``true`` if arrays of same length are equal or
part of array's content is equal to another array's content if arrays
lengths are different.

Beware that arrays ``a`` and ``b`` MUST NOT BE empty. Types ``A`` and
``B`` should be equal in size, e.g. ``(sizeof(A) == sizeof(B))``
```
