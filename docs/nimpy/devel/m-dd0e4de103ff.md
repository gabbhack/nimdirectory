# nimpy/raw\_buffers — nimpy devel

[Version index](https://nimble.eu.org/docs/nimpy/devel/index.md) · [Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const PyBUF\_SIMPLE

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-9dd14ad9ce2b)

```nim
const PyBUF_SIMPLE         = 0
```

## const PyBUF\_WRITABLE

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-7c55ba1442be)

```nim
const PyBUF_WRITABLE       = 0x0001
```

## const PyBUF\_FORMAT

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L12) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-dcf50db80390)

```nim
const PyBUF_FORMAT         = 0x0004
```

## const PyBUF\_ND

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-1be98e10aff0)

```nim
const PyBUF_ND             = 0x0008
```

## const PyBUF\_STRIDES

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-6b6f0b7a1d6a)

```nim
const PyBUF_STRIDES        = 0x0010 or PyBUF_ND
```

## const PyBUF\_C\_CONTIGUOUS

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L15) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-b2d64d0f7711)

```nim
const PyBUF_C_CONTIGUOUS   = 0x0020 or PyBUF_STRIDES
```

## const PyBUF\_F\_CONTIGUOUS

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-d5e0bc1b83f7)

```nim
const PyBUF_F_CONTIGUOUS   = 0x0040 or PyBUF_STRIDES
```

## const PyBUF\_ANY\_CONTIGUOUS

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-1d09aed57d11)

```nim
const PyBUF_ANY_CONTIGUOUS = 0x0080 or PyBUF_STRIDES
```

## const PyBUF\_INDIRECT

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-d40fa146d056)

```nim
const PyBUF_INDIRECT       = 0x0100 or PyBUF_STRIDES
```

## const PyBUF\_CONTIG

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-2ba3640f52f7)

```nim
const PyBUF_CONTIG         = PyBUF_ND or PyBUF_WRITABLE
```

## const PyBUF\_CONTIG\_RO

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-49b70e850b4c)

```nim
const PyBUF_CONTIG_RO      = PyBUF_ND
```

## const PyBUF\_STRIDED

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-371f32086b7e)

```nim
const PyBUF_STRIDED        = PyBUF_STRIDES or PyBUF_WRITABLE
```

## const PyBUF\_STRIDED\_RO

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-3fd728dfae8e)

```nim
const PyBUF_STRIDED_RO     = PyBUF_STRIDES
```

## const PyBUF\_RECORDS

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-9a3d7d38d3e7)

```nim
const PyBUF_RECORDS        = PyBUF_STRIDES or PyBUF_WRITABLE or PyBUF_FORMAT
```

## const PyBUF\_RECORDS\_RO

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L27) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-591499fae703)

```nim
const PyBUF_RECORDS_RO     = PyBUF_STRIDES or PyBUF_FORMAT
```

## const PyBUF\_FULL

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-72bea48faea3)

```nim
const PyBUF_FULL           = PyBUF_INDIRECT or PyBUF_WRITABLE or PyBUF_FORMAT
```

## const PyBUF\_FULL\_RO

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L30) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-06b12d6a08f9)

```nim
const PyBUF_FULL_RO        = PyBUF_INDIRECT or PyBUF_FORMAT
```

## const PyBUF\_READ

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-40f24802608e)

```nim
const PyBUF_READ           = 0x100
```

## const PyBUF\_WRITE

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L33) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-c29c07109d76)

```nim
const PyBUF_WRITE          = 0x200
```

## const PyBUF\_SHADOW

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-60976caf28fe)

```nim
const PyBUF_SHADOW         = 0x400
```

## proc getBuffer

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L36) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-30666b00c3d5)

```nim
proc getBuffer(o: PyObject, buf: var RawPyBuffer, flags: cint)
```

## proc release

[Source](https://github.com/yglukhov/nimpy/blob/b95e7cad8a40a2a3a6d2bb71b53669be684b63b1/nimpy/raw_buffers.nim#L44) · [Declaration](https://nimble.eu.org/docs/nimpy/devel/m-dd0e4de103ff.html#s-3302ec7b306f)

```nim
proc release(buf: var RawPyBuffer)
```
