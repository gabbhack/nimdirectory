# std/typeinfo — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/typeinfo

var x: Any

var i = 42
x = i.toAny
assert x.kind == akInt
assert x.getInt == 42

var s = @[1, 2, 3]
x = s.toAny
assert x.kind == akSequence
assert x.len == 3
```

## type AnyKind

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L48) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-e538f5c1bc30)

```nim
type AnyKind = enum
```

```text
The kind of `Any`.
```

## type Any

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L81) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-919dee15736d)

```nim
type Any = object
```

```text
A type that can represent any nim value.

.. danger:: The wrapped value can be modified with its wrapper! This means
  that `Any` keeps a non-traced pointer to its wrapped value and
  **must not** live longer than its wrapped value.
```

## proc toAny

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L162) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-43901365e330)

```nim
proc toAny[T](x: var T): Any {.inline.}
```

```text
Constructs an `Any` object from `x`. This captures `x`'s address, so
`x` can be modified with its `Any` wrapper! The caller needs to ensure
that the wrapper **does not** live longer than `x`!
```

## proc kind

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L168) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-fa3a6c09c2cb)

```nim
proc kind(x: Any): AnyKind {.inline.}
```

```text
Gets the type kind.
```

## proc size

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L172) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-02c91e5ba9ad)

```nim
proc size(x: Any): int {.inline.}
```

```text
Returns the size of `x`'s type.
```

## proc baseTypeKind

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L176) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-f54f40f65a8b)

```nim
proc baseTypeKind(x: Any): AnyKind {.inline.}
```

```text
Gets the base type's kind. If `x` has no base type, `akNone` is returned.
```

## proc baseTypeSize

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L183) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-7faa1935dead)

```nim
proc baseTypeSize(x: Any): int {.inline.}
```

```text
Returns the size of `x`'s base type. If `x` has no base type, 0 is returned.
```

## proc invokeNew

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L190) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-641e46c08a6f)

```nim
proc invokeNew(x: Any)
```

```text
Performs `new(x)`. `x` needs to represent a `ref`.
```

## proc invokeNewSeq

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L199) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-9739eb4afa32)

```nim
proc invokeNewSeq(x: Any, len: int)
```

```text
Performs `newSeq(x, len)`. `x` needs to represent a `seq`.
```

## proc extendSeq

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L211) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-fc08d7faa1ea)

```nim
proc extendSeq(x: Any)
```

```text
Performs `setLen(x, x.len+1)`. `x` needs to represent a `seq`.
```

## proc setObjectRuntimeType

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L229) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-d2a78019b183)

```nim
proc setObjectRuntimeType(x: Any)
```

```text
This needs to be called to set `x`'s runtime object type field.
```

## proc \[\]

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L241) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-359de6c292b7)

```nim
proc `[]`(x: Any, i: int): Any
```

```text
Accessor for an any `x` that represents an array or a sequence.
```

## proc \[\]=

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L267) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-50d771162a66)

```nim
proc `[]=`(x: Any, i: int, y: Any)
```

```text
Accessor for an any `x` that represents an array or a sequence.
```

## proc len

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L296) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-bedbd9e6ade5)

```nim
proc len(x: Any): int
```

```text
`len` for an any `x` that represents an array or a sequence.
```

## proc base

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L313) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-1a1cd22ed7d4)

```nim
proc base(x: Any): Any
```

```text
Returns the base type of `x` (useful for inherited object types).
```

## proc isNil

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L318) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-2b2f245b01f4)

```nim
proc isNil(x: Any): bool
```

```text
`isNil` for an `x` that represents a cstring, proc or
some pointer type.
```

## proc getPointer

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L328) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-e5b1cb0aa9e0)

```nim
proc getPointer(x: Any): pointer
```

```text
Retrieves the pointer value out of `x`. `x` needs to be of kind
`akString`, `akCString`, `akProc`, `akRef`, `akPtr`,
`akPointer` or `akSequence`.
```

## proc setPointer

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L335) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-b589e53dffed)

```nim
proc setPointer(x: Any, y: pointer)
```

```text
Sets the pointer value of `x`. `x` needs to be of kind
`akString`, `akCString`, `akProc`, `akRef`, `akPtr`,
`akPointer` or `akSequence`.
```

## iterator fields

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L359) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-bbb27005f98b)

```nim
iterator fields(x: Any): tuple[name: string, any: Any]
```

```text
Iterates over every active field of `x`. `x` needs to represent an object
or a tuple.
```

## proc \[\]=

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L397) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-20d86c3b6335)

```nim
proc `[]=`(x: Any, fieldName: string, value: Any)
```

```text
Sets a field of `x`. `x` needs to represent an object or a tuple.
```

## proc \[\]

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L411) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-73f6f0f8d779)

```nim
proc `[]`(x: Any, fieldName: string): Any
```

```text
Gets a field of `x`. `x` needs to represent an object or a tuple.
```

## proc \[\]

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L427) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-bb50e5deca12)

```nim
proc `[]`(x: Any): Any
```

```text
Dereference operator for `Any`. `x` needs to represent a ptr or a ref.
```

## proc \[\]=

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L433) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-9aa109057ea8)

```nim
proc `[]=`(x, y: Any)
```

```text
Dereference operator for `Any`. `x` needs to represent a ptr or a ref.
```

## proc getInt

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L439) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-51e3c2ad0d06)

```nim
proc getInt(x: Any): int
```

```text
Retrieves the `int` value out of `x`. `x` needs to represent an `int`.
```

## proc getInt8

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L444) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-dc2874fcbc67)

```nim
proc getInt8(x: Any): int8
```

```text
Retrieves the `int8` value out of `x`. `x` needs to represent an `int8`.
```

## proc getInt16

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L449) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-1b79f86299c5)

```nim
proc getInt16(x: Any): int16
```

```text
Retrieves the `int16` value out of `x`. `x` needs to represent an `int16`.
```

## proc getInt32

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L454) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-c1a7a0d60950)

```nim
proc getInt32(x: Any): int32
```

```text
Retrieves the `int32` value out of `x`. `x` needs to represent an `int32`.
```

## proc getInt64

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L459) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-a8e92bdeb8ac)

```nim
proc getInt64(x: Any): int64
```

```text
Retrieves the `int64` value out of `x`. `x` needs to represent an `int64`.
```

## proc getBiggestInt

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L464) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-b1385f434fe6)

```nim
proc getBiggestInt(x: Any): BiggestInt
```

```text
Retrieves the integer value out of `x`. `x` needs to represent
some integer, a bool, a char, an enum or a small enough bit set.
The value might be sign-extended to `BiggestInt`.
```

## proc setBiggestInt

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L490) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-a32a96430038)

```nim
proc setBiggestInt(x: Any, y: BiggestInt)
```

```text
Sets the integer value of `x`. `x` needs to represent
some integer, a bool, a char, an enum or a small enough bit set.
```

## proc getUInt

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L515) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-5a6cb2e01373)

```nim
proc getUInt(x: Any): uint
```

```text
Retrieves the `uint` value out of `x`. `x` needs to represent a `uint`.
```

## proc getUInt8

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L520) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-7bf4fdd6cb39)

```nim
proc getUInt8(x: Any): uint8
```

```text
Retrieves the `uint8` value out of `x`. `x` needs to represent a `uint8`.
```

## proc getUInt16

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L525) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-7549b75f4274)

```nim
proc getUInt16(x: Any): uint16
```

```text
Retrieves the `uint16` value out of `x`. `x` needs to represent a `uint16`.
```

## proc getUInt32

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L530) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-f4fc04f959a4)

```nim
proc getUInt32(x: Any): uint32
```

```text
Retrieves the `uint32` value out of `x`. `x` needs to represent a `uint32`.
```

## proc getUInt64

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L535) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-fcfcb6e2bacb)

```nim
proc getUInt64(x: Any): uint64
```

```text
Retrieves the `uint64` value out of `x`. `x` needs to represent a `uint64`.
```

## proc getBiggestUint

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L540) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-bf690db1bfc7)

```nim
proc getBiggestUint(x: Any): uint64
```

```text
Retrieves the unsigned integer value out of `x`. `x` needs to
represent an unsigned integer.
```

## proc setBiggestUint

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L552) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-4f341b379e3a)

```nim
proc setBiggestUint(x: Any; y: uint64)
```

```text
Sets the unsigned integer value of `x`. `x` needs to represent an
unsigned integer.
```

## proc getChar

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L564) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-60242c248fda)

```nim
proc getChar(x: Any): char
```

```text
Retrieves the `char` value out of `x`. `x` needs to represent a `char`.
```

## proc getBool

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L570) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-5b013976b6a8)

```nim
proc getBool(x: Any): bool
```

```text
Retrieves the `bool` value out of `x`. `x` needs to represent a `bool`.
```

## proc skipRange

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L576) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-17b7505b07de)

```nim
proc skipRange(x: Any): Any
```

```text
Skips the range information of `x`.
```

## proc getEnumOrdinal

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L582) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-4dbea29da036)

```nim
proc getEnumOrdinal(x: Any, name: string): int
```

```text
Gets the enum field ordinal from `name`. `x` needs to represent an enum
but is only used to access the type information. In case of an error
`low(int)` is returned.
```

## proc getEnumField

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L598) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-b82e9f8f9d97)

```nim
proc getEnumField(x: Any, ordinalValue: int): string
```

```text
Gets the enum field name as a string. `x` needs to represent an enum
but is only used to access the type information. The field name of
`ordinalValue` is returned.
```

## proc getEnumField

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L616) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-5b9e56923e38)

```nim
proc getEnumField(x: Any): string
```

```text
Gets the enum field name as a string. `x` needs to represent an enum.
```

## proc getFloat

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L620) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-7978683bc692)

```nim
proc getFloat(x: Any): float
```

```text
Retrieves the `float` value out of `x`. `x` needs to represent a `float`.
```

## proc getFloat32

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L625) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-7eb5881dd94b)

```nim
proc getFloat32(x: Any): float32
```

```text
Retrieves the `float32` value out of `x`. `x` needs to represent a `float32`.
```

## proc getFloat64

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L630) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-81fabe1f8f9c)

```nim
proc getFloat64(x: Any): float64
```

```text
Retrieves the `float64` value out of `x`. `x` needs to represent a `float64`.
```

## proc getBiggestFloat

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L635) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-08afa640d91c)

```nim
proc getBiggestFloat(x: Any): BiggestFloat
```

```text
Retrieves the float value out of `x`. `x` needs to represent
some float. The value is extended to `BiggestFloat`.
```

## proc setBiggestFloat

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L644) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-03ff6d403496)

```nim
proc setBiggestFloat(x: Any, y: BiggestFloat)
```

```text
Sets the float value of `x`. `x` needs to represent
some float.
```

## proc getString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L653) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-778ed5180199)

```nim
proc getString(x: Any): string
```

```text
Retrieves the `string` value out of `x`. `x` needs to represent a `string`.
```

## proc setString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L662) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-85391d0beaab)

```nim
proc setString(x: Any, y: string)
```

```text
Sets the `string` value of `x`. `x` needs to represent a `string`.
```

## proc getCString

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L667) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-ba8816a8622d)

```nim
proc getCString(x: Any): cstring
```

```text
Retrieves the `cstring` value out of `x`. `x` needs to represent a `cstring`.
```

## proc assign

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L672) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-bae4c03831db)

```nim
proc assign(x, y: Any)
```

```text
Copies the value of `y` to `x`. The assignment operator for `Any`
does NOT do this; it performs a shallow copy instead!
```

## iterator elements

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L678) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-3bc980a761a4)

```nim
iterator elements(x: Any): int
```

```text
Iterates over every element of `x`. `x` needs to represent a `set`.
```

## proc inclSetElement

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/core/typeinfo.nim#L700) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-abd3a10386cf.html#s-36a15adfa737)

```nim
proc inclSetElement(x: Any, elem: int)
```

```text
Includes an element `elem` in `x`. `x` needs to represent a Nim bitset.
```
