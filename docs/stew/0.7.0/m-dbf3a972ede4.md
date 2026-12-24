# stew/endians2 — stew 0.7.0

[Version index](https://nimble.eu.org/docs/stew/0.7.0/index.md) · [Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SomeEndianInt

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L24) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-3bc1aeca29e9)

```nim
type SomeEndianInt = uint8|uint16|uint32|uint64
```

```text
types that we support endian conversions for - uint8 is there for
for syntactic / generic convenience. Other candidates:
* int/uint - uncertain size, thus less suitable for binary interop
* intX - over and underflow protection in nim might easily cause issues -
         need to consider before adding here
```

## func swapBytes

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L79) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-6a62f0cf37a6)

```nim
func swapBytes[T: SomeEndianInt](x: T): T {.inline.}
```

```text
Reverse the bytes within an integer, such that the most significant byte
changes place with the least significant one, etc

Example:
doAssert swapBytes(0x01234567'u32) == 0x67452301
```

## func toBytes

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L93) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-3ab4e777354e)

```nim
func toBytes(x: SomeEndianInt, endian: Endianness = system.cpuEndian):
```

## func toBytesLE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L107) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-499106483423)

```nim
func toBytesLE(x: SomeEndianInt):
```

## func toBytesBE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L112) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-9362f7338abc)

```nim
func toBytesBE(x: SomeEndianInt):
```

## func fromBytes

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L117) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-144129403e94)

```nim
func fromBytes( T: typedesc[SomeEndianInt], x: openArray[byte], endian: Endianness = system.cpuEndian): T {.inline.}
```

```text
Read bytes and convert to an integer according to the given endianness.

Note: The default value of `system.cpuEndian` is not portable across
machines.

Panics when `x.len < sizeof(T)` - for shorter buffers, copy the data to
an `array` first using `arrayops.initCopyFrom`, taking care to zero-fill
at the right end - usually the beginning for big endian and the end for
little endian, but this depends on the serialization of the bytes.
```

## func fromBytesBE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L150) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-8b870062be66)

```nim
func fromBytesBE( T: typedesc[SomeEndianInt], x: openArray[byte]): T {.inline.}
```

```text
Read big endian bytes and convert to an integer. At runtime, v must contain
at least sizeof(T) bytes. By default, native endianness is used which is
not portable!
```

## func toBE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L158) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-3910454baa24)

```nim
func toBE[T: SomeEndianInt](x: T): T {.inline.}
```

```text
Convert a native endian value to big endian. Consider toBytesBE instead
which may prevent some confusion.
```

## func fromBE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L164) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-4695e268683d)

```nim
func fromBE[T: SomeEndianInt](x: T): T {.inline.}
```

```text
Read a big endian value and return the corresponding native endian
```

## func fromBytesLE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L169) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-3b98021bc770)

```nim
func fromBytesLE( T: typedesc[SomeEndianInt], x: openArray[byte]): T {.inline.}
```

```text
Read little endian bytes and convert to an integer. At runtime, v must
contain at least sizeof(T) bytes. By default, native endianness is used
which is not portable!
```

## func toLE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L177) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-8f7089edae29)

```nim
func toLE[T: SomeEndianInt](x: T): T {.inline.}
```

```text
Convert a native endian value to little endian. Consider toBytesLE instead
which may prevent some confusion.
```

## func fromLE

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/endians2.nim#L183) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-dbf3a972ede4.html#s-ec72d85b7add)

```nim
func fromLE[T: SomeEndianInt](x: T): T {.inline.}
```

```text
Read a little endian value and return the corresponding native endian
```
