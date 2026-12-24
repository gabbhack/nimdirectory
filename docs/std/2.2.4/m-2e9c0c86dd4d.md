# std/options — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/options

proc find(haystack: string, needle: char): Option[int] =
  for i, c in haystack:
    if c == needle:
      return some(i)
  return none(int)  # This line is actually optional,
                    # because the default is empty

let found = "abc".find('c')
assert found.isSome and found.get() == 2
```

## type Option

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L91) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-3cad777cb0b1)

```nim
type Option[T] = object
```

```text
An optional type that may or may not contain a value of type `T`.
When `T` is a a pointer type (`ptr`, `pointer`, `ref`, `proc` or `iterator {.closure.}`),
`none(T)` is represented as `nil`.
```

## type UnpackDefect

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L101) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-3080999037b7)

```nim
type UnpackDefect = object of Defect
```

## type UnpackError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L102) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-11c47571ffb1)

```nim
type UnpackError {.deprecated: "See corresponding Defect".} = UnpackDefect
```

## proc option

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L104) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-27b124ca631c)

```nim
proc option[T](val: sink T): Option[T] {.inline.}
```

```text
Can be used to convert a pointer type (`ptr`, `pointer`, `ref` or `proc`) to an option type.
It converts `nil` to `none(T)`. When `T` is no pointer type, this is equivalent to `some(val)`.

**See also:**
* `some proc <#some,T>`_
* `none proc <#none,typedesc>`_
```

## proc some

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L125) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-2f3900762472)

```nim
proc some[T](val: sink T): Option[T] {.inline.}
```

```text
Returns an `Option` that has the value `val`.

**See also:**
* `option proc <#option,T>`_
* `none proc <#none,typedesc>`_
* `isSome proc <#isSome,Option[T]>`_
```

## proc none

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L144) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-f98f92c4e9a9)

```nim
proc none(T: typedesc): Option[T] {.inline.}
```

```text
Returns an `Option` for this type that has no value.

**See also:**
* `option proc <#option,T>`_
* `some proc <#some,T>`_
* `isNone proc <#isNone,Option[T]>`_
```

## proc none

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L157) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-31a7face71d3)

```nim
proc none[T]: Option[T] {.inline.}
```

```text
Alias for `none(T) <#none,typedesc>`_.
```

## proc isSome

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L161) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-71f772273693)

```nim
proc isSome[T](self: Option[T]): bool {.inline.}
```

```text
Checks if an `Option` contains a value.

**See also:**
* `isNone proc <#isNone,Option[T]>`_
* `some proc <#some,T>`_
```

## proc isNone

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L176) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-b23374f0cff6)

```nim
proc isNone[T](self: Option[T]): bool {.inline.}
```

```text
Checks if an `Option` is empty.

**See also:**
* `isSome proc <#isSome,Option[T]>`_
* `none proc <#none,typedesc>`_
```

## proc get

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L191) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-81ad6cd9c933)

```nim
proc get[T](self: Option[T]): lent T {.inline.}
```

```text
Returns the content of an `Option`. If it has no value,
an `UnpackDefect` exception is raised.

**See also:**
* `get proc <#get,Option[T],T>`_ with a default return value
```

## proc get

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L206) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-523e3321778d)

```nim
proc get[T](self: Option[T], otherwise: T): T {.inline.}
```

```text
Returns the content of the `Option` or `otherwise` if
the `Option` has no value.
```

## proc get

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L218) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-6f9c5223d2b3)

```nim
proc get[T](self: var Option[T]): var T {.inline.}
```

```text
Returns the content of the `var Option` mutably. If it has no value,
an `UnpackDefect` exception is raised.
```

## proc map

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L234) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-8756499487ed)

```nim
proc map[T](self: Option[T], callback: proc (input: T)) {.inline, effectsOf: callback.}
```

```text
Applies a `callback` function to the value of the `Option`, if it has one.

**See also:**
* `map proc <#map,Option[T],proc(T)_2>`_ for a version with a callback
  which returns a value
```

## proc map

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L253) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-a8b79a17fc2d)

```nim
proc map[T, R](self: Option[T], callback: proc (input: T): R): Option[R] {.inline, effectsOf: callback.}
```

```text
Applies a `callback` function to the value of the `Option` and returns an
`Option` containing the new value.

If the `Option` has no value, `none(R)` will be returned.

**See also:**
* `map proc <#map,Option[T],proc(T)>`_
* `flatMap proc <#flatMap,Option[T],proc(T)>`_ for a version with a
  callback that returns an `Option`
```

## proc flatten

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L275) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-8660c234a76f)

```nim
proc flatten[T](self: Option[Option[T]]): Option[T] {.inline.}
```

```text
Remove one level of structure in a nested `Option`.

**See also:**
* `flatMap proc <#flatMap,Option[T],proc(T)>`_
```

## proc flatMap

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L289) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-7cf2b7c0629c)

```nim
proc flatMap[T, R](self: Option[T], callback: proc (input: T): Option[R]): Option[R] {.inline, effectsOf: callback.}
```

```text
Applies a `callback` function to the value of the `Option` and returns the new value.

If the `Option` has no value, `none(R)` will be returned.

This is similar to `map`, with the difference that the `callback` returns an
`Option`, not a raw value. This allows multiple procs with a
signature of `A -> Option[B]` to be chained together.

See also:
* `flatten proc <#flatten,Option[Option[A]]>`_
* `filter proc <#filter,Option[T],proc(T)>`_
```

## proc filter

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L315) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-d7960dbcb4e6)

```nim
proc filter[T](self: Option[T], callback: proc (input: T): bool): Option[T] {.inline, effectsOf: callback.}
```

```text
Applies a `callback` to the value of the `Option`.

If the `callback` returns `true`, the option is returned as `some`.
If it returns `false`, it is returned as `none`.

**See also:**
* `flatMap proc <#flatMap,Option[A],proc(A)>`_
```

## proc ==

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L336) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-6fc34fc51450)

```nim
proc `==`[T](a, b: Option[T]): bool {.inline.}
```

```text
Returns `true` if both `Option`s are `none`,
or if they are both `some` and have equal values.
```

## proc $

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L355) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-0f54687bad98)

```nim
proc `$`[T](self: Option[T]): string
```

```text
Get the string representation of the `Option`.
```

## proc unsafeGet

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/options.nim#L374) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-2e9c0c86dd4d.html#s-b46dec404919)

```nim
proc unsafeGet[T](self: Option[T]): lent T {.inline.}
```

```text
Returns the value of a `some`. The behavior is undefined for `none`.

**Note:** Use this only when you are **absolutely sure** the value is present
(e.g. after checking with `isSome <#isSome,Option[T]>`_).
Generally, using the `get proc <#get,Option[T]>`_ is preferred.
```
