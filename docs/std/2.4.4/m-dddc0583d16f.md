# std/typetraits — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/typetraits

type A = enum a0 = 2, a1 = 4, a2
type B = enum b0 = 2, b1, b2
assert A is enum
assert A is HoleyEnum
assert A isnot OrdinalEnum
assert B isnot HoleyEnum
assert B is OrdinalEnum
assert int isnot HoleyEnum
type C[T] = enum h0 = 2, h1 = 4
assert C[float] is HoleyEnum
```

## type HoleyEnum

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L22) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-56ae062dff6e)

```nim
type HoleyEnum = (not Ordinal) and enum
```

```text
Enum with holes.
```

## type OrdinalEnum

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L23) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-102597324cbd)

```nim
type OrdinalEnum = Ordinal and enum
```

```text
Enum without holes.
```

## proc name

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L37) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-133eb07219ef)

```nim
proc name(t: typedesc): string {.magic: "TypeTrait".}
```

```text
Returns the name of `t`.

Alias for `system.\`$\`(t) <dollars.html#$,typedesc>`_ since Nim v0.20.
```

## proc arity

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L45) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-c6cd8d8a69cd)

```nim
proc arity(t: typedesc): int {.magic: "TypeTrait".}
```

```text
Returns the arity of `t`. This is the number of "type"
components or the number of generic parameters a given type `t` has.
```

## proc genericHead

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L54) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-b196d0f6d9d0)

```nim
proc genericHead(t: typedesc): typedesc {.magic: "TypeTrait".}
```

```text
Accepts an instantiated generic type and returns its
uninstantiated form.
A compile-time error will be produced if the supplied type
is not generic.

**See also:**
* `stripGenericParams proc <#stripGenericParams,typedesc>`_
```

## proc stripGenericParams

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L84) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-054f24525cb4)

```nim
proc stripGenericParams(t: typedesc): typedesc {.magic: "TypeTrait".}
```

```text
This trait is similar to `genericHead <#genericHead,typedesc>`_, but
instead of producing an error for non-generic types, it will just return
them unmodified.
```

## proc supportsCopyMem

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L94) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-ab5695edb603)

```nim
proc supportsCopyMem(t: typedesc): bool {.magic: "TypeTrait".}
```

```text
Returns true if `t` is safe to use for `copyMem`:idx:.

Other languages name a type like these `blob`:idx:.
```

## proc canFormCycles

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L99) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-607547d1e92d)

```nim
proc canFormCycles(t: typedesc): bool {.magic: "TypeTrait".}
```

```text
Returns true if `t` can form cycles.
```

## proc hasDefaultValue

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L102) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-884e6212cbfd)

```nim
proc hasDefaultValue(t: typedesc): bool {.magic: "TypeTrait".}
```

```text
Returns true if `t` has a valid default value.
```

## proc isNamedTuple

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L119) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-b5eb5c3d3aa6)

```nim
proc isNamedTuple(T: typedesc): bool {.magic: "TypeTrait".}
```

```text
Returns true for named tuples, false for any other type.
```

## template pointerBase

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L126) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-7c15556f18a3)

```nim
template pointerBase[T](_: typedesc[ptr T | ref T]): typedesc
```

```text
Returns `T` for `ref T | ptr T`.
```

## proc rangeBase

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L136) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-91034092970b)

```nim
proc rangeBase(T: typedesc[range]): typedesc {.magic: "TypeTrait".}
```

```text
Returns the base type for range types, or the type itself otherwise.

**See also:**
* `rangeBase template <#rangeBase.t,T>`_
```

## template rangeBase

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L149) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-aaad64d6e6cb)

```nim
template rangeBase[T: range](a: T): untyped
```

```text
Overload of `rangeBase <#rangeBase,typedesc,static[bool]>`_ for values.
```

## proc distinctBase

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L170) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-3bf330edc325)

```nim
proc distinctBase(T: typedesc, recursive: static bool = true): typedesc {.magic: "TypeTrait".}
```

```text
Returns the base type for distinct types, or the type itself otherwise.
If `recursive` is false, only the immediate distinct base will be returned.

**See also:**
* `distinctBase template <#distinctBase.t,T,static[bool]>`_
```

## macro enumLen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L246) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-9d8edeeafe0e)

```nim
macro enumLen(T: typedesc[enum]): int
```

```text
Returns the number of items in the enum `T`.
```

## proc hasClosure

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L344) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-d3233ce20e51)

```nim
proc hasClosure(fn: NimNode): bool {.since: (1, 5, 1).}
```

```text
Returns true if the func/proc/etc `fn` has `closure`.
`fn` has to be a resolved symbol of kind `nnkSym`. This
implies that the macro that calls this proc should accept `typed`
arguments and not `untyped` arguments.
```

## template toUnsigned

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L352) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-9762b46895b5)

```nim
template toUnsigned(T: typedesc[SomeInteger and not range]): untyped
```

```text
Returns an unsigned type with same bit size as `T`.
```

## template toSigned

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/typetraits.nim#L367) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-dddc0583d16f.html#s-edea7f84d31a)

```nim
template toSigned(T: typedesc[SomeInteger and not range]): untyped
```

```text
Returns a signed type with same bit size as `T`.
```
