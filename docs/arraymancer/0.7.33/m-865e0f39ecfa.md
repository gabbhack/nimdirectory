# arraymancer/tensor/accessors\_macros\_syntax — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SteppedSlice

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L56) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-b230a242ef77)

```nim
type SteppedSlice = object
  a*, b*: int
  step*: int
  a_from_end*: bool
  b_from_end*: bool
```

```text
Internal: A slice object related to a tensor single dimension:
  - a, b: Respectively the beginning and the end of the range of the dimension
  - step: The stepping of the slice (can be negative)
  - a/b_from_end: Indicates if a/b should be counted from 0 or from the end of the tensor relevant dimension.
Slicing syntax like a[2, 1..<5, _] will be converted at compile-time to SteppedSlices
```

## type Step

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L67) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-5aa7206890c8)

```nim
type Step = object
```

```text
Internal: Workaround to build ``SteppedSlice`` without using parenthesis.

Expected syntax is ``tensor[0..10|1]``.

Due to operator precedence of ``|`` over ``..`` [0..10|1] is interpreted as [0..(10|1)]
```

## const \_

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L78) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-b36c6c2d9145)

```nim
const _ = SteppedSlice(b: 1, step: 1, b_from_end: true)
```

## type Ellipsis

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L80) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-6a477667fcf8)

```nim
type Ellipsis = object
```

```text
Dummy type for ellipsis i.e. "Don't slice the rest of dimensions"
```

## const ...

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L82) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-9b068c945845)

```nim
const `...` = Ellipsis()
```

## type ArrayOfSlices

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L87) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-38d0d4612672)

```nim
type ArrayOfSlices = DynamicStackArray[SteppedSlice]
```

## proc toArrayOfSlices

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L89) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-2e986a332894)

```nim
proc toArrayOfSlices(s: varargs[SteppedSlice]): ArrayOfSlices {.inline.}
```

## proc initSpanSlices

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L97) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-2eaf933fd96a)

```nim
proc initSpanSlices(len: int): ArrayOfSlices {.inline.}
```

## proc \|

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L108) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-e108ed337350)

```nim
proc `|`(s: Slice[int], step: int): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: A ``SteppedSlice`` constructor
Input:
    - a slice
    - a step
Returns:
    - a ``SteppedSlice``
```

## proc \|

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L117) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-d6dd0adcbc2d)

```nim
proc `|`(b, step: int): Step {.noSideEffect, inline.}
```

```text
Internal: A ``Step`` constructor

``Step`` is a workaround due to operator precedence.

[0..10|1] is interpreted as [0..(10|1)]
Input:
    - the end of a slice range
    - a step
Returns:
    - a ``Step``
```

## proc \|

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L130) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-abea35e9b9b2)

```nim
proc `|`(ss: SteppedSlice, step: int): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Modifies the step of a ``SteppedSlice``
Input:
    - a ``SteppedSLice``
    - the new stepping
Returns:
    - a ``SteppedSLice``
```

## proc \|+

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L140) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-58b2ade1acb5)

```nim
proc `|+`(s: Slice[int], step: int): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Alias for ``|``
```

## proc \|+

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L144) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-18337c8b78c1)

```nim
proc `|+`(b, step: int): Step {.noSideEffect, inline.}
```

```text
Internal: Alias for ``|``
```

## proc \|+

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L148) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-5b03e8a015eb)

```nim
proc `|+`(ss: SteppedSlice, step: int): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Alias for ``|``
```

## proc \|-

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L152) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-0553acb6689d)

```nim
proc `|-`(s: Slice[int], step: int): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: A ``SteppedSlice`` constructor

Workaround to tensor[slice|-1] being interpreted as [slice `|-` 1]

Properly create ``SteppedSLice`` with negative stepping
```

## proc \|-

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L160) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-a69dc3fa08de)

```nim
proc `|-`(b, step: int): Step {.noSideEffect, inline.}
```

```text
Internal: A ``SteppedSlice`` constructor

Workaround to tensor[0..10|-1] being intepreted as [0 .. (10 `|-` 1)]

Properly create ``SteppedSLice`` with negative stepping
```

## proc \|-

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L168) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-3e7a92f133a1)

```nim
proc `|-`(ss: SteppedSlice, step: int): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Modifies the step of a ``SteppedSlice``

Workaround to tensor[slice|-1] being interpreted as [slice `|-` 1]

Properly create ``SteppedSLice`` with negative stepping
```

## proc ..

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L177) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-fda1d01248a1)

```nim
proc `..`(a: int, s: Step): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Build a SteppedSlice from [a .. (b|step)] (workaround to operator precedence)
Input:
    - the beginning of the slice range
    - a ``Step`` workaround object
Returns:
    - a ``SteppedSlice``, end of range will be inclusive
```

## proc ..<

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L186) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-015d231de3a7)

```nim
proc `..<`(a: int, s: Step): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Build a SteppedSlice from [a ..< (b|step)] (workaround to operator precedence)
Input:
    - the beginning of the slice range
    - a ``Step`` workaround object
Returns:
    - a ``SteppedSlice``, end of range will be exclusive.
```

## proc ..^

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L195) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-78d624737e23)

```nim
proc `..^`(a: int, s: Step): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Build a SteppedSlice from [a ..^ (b|step)] (workaround to operator precedence and ..^b not being interpreted as .. ^b)
Input:
    - the beginning of the slice range
    - a ``Step`` workaround object
Returns:
    - a ``SteppedSlice``, end of range will start at "b" away from the end
```

## proc ^

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L204) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-4ee541cfc987)

```nim
proc `^`(s: SteppedSlice): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Prefix to a to indicate starting the slice at "a" away from the end
Note: This does not automatically inverse stepping, what if we want ^5..^1
```

## proc ^

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/tensor/accessors_macros_syntax.nim#L210) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.html#s-209bd2f02385)

```nim
proc `^`(s: Slice): SteppedSlice {.noSideEffect, inline.}
```

```text
Internal: Prefix to a to indicate starting the slice at "a" away from the end
Note: This does not automatically inverse stepping, what if we want ^5..^1
```
