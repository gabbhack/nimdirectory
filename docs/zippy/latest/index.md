# zippy 0.10.20 API

Reference: [zippy](https://nimble.eu.org/docs/zippy/0.10.20/) · full · 88 indexed declarations

Commit: cd562ba43ae8904a4d1ba55611b8a521ef4a179e · Compiler: 2.4.4 · Coverage: 9%

## Declared requirements

```text
nim >= 1.0.10
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests failed
- 2.2.4 (Linux amd64): docs full, compile passed, tests failed

## Modules

- [zippy](https://nimble.eu.org/docs/zippy/0.10.20/m-e80046844d5c.md): 6 declarations
- [zippy/adler32](https://nimble.eu.org/docs/zippy/0.10.20/m-279ad51a9cf5.md): 2 declarations
- [zippy/adler32\_simd](https://nimble.eu.org/docs/zippy/0.10.20/m-5df72e490bb9.md): 1 declarations
- [zippy/bitstreams](https://nimble.eu.org/docs/zippy/0.10.20/m-96e79c474e08.md): 10 declarations
- [zippy/common](https://nimble.eu.org/docs/zippy/0.10.20/m-42c67d55c426.md): 7 declarations
- [zippy/crc](https://nimble.eu.org/docs/zippy/0.10.20/m-4192d19533df.md): 2 declarations
- [zippy/crc32\_simd](https://nimble.eu.org/docs/zippy/0.10.20/m-6c38f4fe36bd.md): 1 declarations
- [zippy/deflate](https://nimble.eu.org/docs/zippy/0.10.20/m-a3fded3c67de.md): 1 declarations
- [zippy/gzip](https://nimble.eu.org/docs/zippy/0.10.20/m-f070de29cde4.md): 1 declarations
- [zippy/inflate](https://nimble.eu.org/docs/zippy/0.10.20/m-ef3370fe286b.md): 1 declarations
- [zippy/internal](https://nimble.eu.org/docs/zippy/0.10.20/m-e36bd77030e1.md): 54 declarations
- [zippy/lz77](https://nimble.eu.org/docs/zippy/0.10.20/m-9e73716e8126.md): 1 declarations
- [zippy/snappy](https://nimble.eu.org/docs/zippy/0.10.20/m-afaee6dd09bb.md): 1 declarations

## API diff

0.10.19 → 0.10.20: 0 added, 0 removed, 1 changed. [0.10.19](https://nimble.eu.org/docs/zippy/0.10.19/index.md) → [0.10.20](https://nimble.eu.org/docs/zippy/0.10.20/index.md)

```diff
- src/zippy/bitstreams.nim: BitStreamReader = object
  src*: ptr UncheckedArray[uint8]
  len*, pos*: int
  when false:
    bitBuffer*: uint32
  else:
    bitBuffer*: uint64
  bitsBuffered*: int
+ src/zippy/bitstreams.nim: BitStreamReader = object
  src*: ptr UncheckedArray[uint8]
  len*, pos*: int
  bitBuffer*: uint64
  bitsBuffered*: int
```
