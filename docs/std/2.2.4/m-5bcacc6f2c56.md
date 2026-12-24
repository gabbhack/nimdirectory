# std/sequtils — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/sequtils

import std/sugar

# Creating a sequence from 1 to 10, multiplying each member by 2,
# keeping only the members which are not divisible by 6.
let
  foo = toSeq(1..10).map(x => x * 2).filter(x => x mod 6 != 0)
  bar = toSeq(1..10).mapIt(it * 2).filterIt(it mod 6 != 0)
  baz = collect:
    for i in 1..10:
      let j = 2 * i
      if j mod 6 != 0:
        j

doAssert foo == bar
doAssert foo == baz
doAssert foo == @[2, 4, 8, 10, 14, 16, 20]

doAssert foo.any(x => x > 17)
doAssert not bar.allIt(it < 20)
doAssert foo.foldl(a + b) == 74 # sum of all members
```

## func concat

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L119) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-d6a3e7feeffa)

```nim
func concat[T](seqs: varargs[seq[T]]): seq[T]
```

```text
Takes several sequences' items and returns them inside a new sequence.
All sequences must be of the same type.

**See also:**
* `distribute func<#distribute,seq[T],Positive>`_ for a reverse
  operation
```

## func addUnique

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L144) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-58f076daba3b)

```nim
func addUnique[T](s: var seq[T], x: sink T)
```

```text
Adds `x` to the container `s` if it is not already present.
Uses `==` to check if the item is already present.
```

## func count

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L160) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-5a8ccd173f19)

```nim
func count[T](s: openArray[T], x: T): int
```

```text
Returns the number of occurrences of the item `x` in the container `s`.
```

## func cycle

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L175) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-cbc52fc8f5e1)

```nim
func cycle[T](s: openArray[T], n: Natural): seq[T]
```

```text
Returns a new sequence with the items of the container `s` repeated
`n` times.
`n` must be a non-negative number (zero or more).
```

## proc repeat

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L193) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-48e0113bc185)

```nim
proc repeat[T](x: T, n: Natural): seq[T]
```

```text
Returns a new sequence with the item `x` repeated `n` times.
`n` must be a non-negative number (zero or more).
```

## func deduplicate

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L206) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-92633d808364)

```nim
func deduplicate[T](s: openArray[T], isSorted: bool = false): seq[T]
```

```text
Returns a new sequence without duplicates.

Setting the optional argument `isSorted` to true (default: false)
uses a faster algorithm for deduplication.
```

## func minIndex

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L234) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-c0438c6e3000)

```nim
func minIndex[T](s: openArray[T]): int {.since: (1, 1).}
```

```text
Returns the index of the minimum value of `s`.
`T` needs to have a `<` operator.
```

## func maxIndex

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L251) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-4b83ec9babbf)

```nim
func maxIndex[T](s: openArray[T]): int {.since: (1, 1).}
```

```text
Returns the index of the maximum value of `s`.
`T` needs to have a `<` operator.
```

## func minmax

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L268) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-9c27719b5a85)

```nim
func minmax[T](x: openArray[T]): (T, T)
```

```text
The minimum and maximum values of `x`. `T` needs to have a `<` operator.
```

## proc unzip

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L322) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-89c063858697)

```nim
proc unzip[S, T](s: openArray[(S, T)]): (seq[S], seq[T]) {.since: (1, 1).}
```

```text
Returns a tuple of two sequences split out from a sequence of 2-field tuples.
```

## func distribute

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L336) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-7a50a3d25613)

```nim
func distribute[T](s: seq[T], num: Positive, spread = true): seq[seq[T]]
```

```text
Splits and distributes a sequence `s` into `num` sub-sequences.

Returns a sequence of `num` sequences. For *some* input values this is the
inverse of the `concat <#concat,varargs[seq[T]]>`_ func.
The input sequence `s` can be empty, which will produce
`num` empty sequences.

If `spread` is false and the length of `s` is not a multiple of `num`, the
func will max out the first sub-sequence with `1 + len(s) div num`
entries, leaving the remainder of elements to the last sequence.

On the other hand, if `spread` is true, the func will distribute evenly
the remainder of the division across all sequences, which makes the result
more suited to multithreading where you are passing equal sized work units
to a thread pool and want to maximize core usage.
```

## proc map

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L392) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-ae2b6f0e1d19)

```nim
proc map[T, S](s: openArray[T], op: proc (x: T): S {.closure.}):
```

## proc apply

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L418) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-691e6633f516)

```nim
proc apply[T](s: var openArray[T], op: proc (x: var T) {.closure.})
```

## proc apply

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L437) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-747e70361819)

```nim
proc apply[T](s: var openArray[T], op: proc (x: T): T {.closure.})
```

## proc apply

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L457) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-7450f7b43fd1)

```nim
proc apply[T](s: openArray[T], op: proc (x: T) {.closure.}) {.inline, since: (1, 3), effectsOf: op.}
```

```text
Same as `apply` but for a proc that does not return anything
and does not mutate `s` directly.
```

## iterator filter

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L466) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-dcaf94493f6a)

```nim
iterator filter[T](s: openArray[T], pred: proc(x: T): bool {.closure.}): T {.effectsOf: pred.}
```

```text
Iterates through a container `s` and yields every item that fulfills the
predicate `pred` (a function that returns a `bool`).

Instead of using `map` and `filter`, consider using the `collect` macro
from the `sugar` module.

**See also:**
* `sugar.collect macro<sugar.html#collect.m%2Cuntyped%2Cuntyped>`_
* `filter proc<#filter,openArray[T],proc(T)>`_
* `filterIt template<#filterIt.t,untyped,untyped>`_
```

## proc filter

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L489) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-926944983e57)

```nim
proc filter[T](s: openArray[T], pred: proc(x: T): bool {.closure.}): seq[T]
```

## proc keepIf

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L516) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-1533ab0dc4af)

```nim
proc keepIf[T](s: var seq[T], pred: proc(x: T): bool {.closure.})
```

## func delete

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L546) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-65f5883c2d1d)

```nim
func delete[T](s: var seq[T]; slice: Slice[int])
```

```text
Deletes the items `s[slice]`, raising `IndexDefect` if the slice contains
elements out of range.

This operation moves all elements after `s[slice]` in linear time.
```

## func delete

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L586) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-485e970ae19f)

```nim
func delete[T](s: var seq[T]; first, last: Natural) {.deprecated: "use `delete(s, first..last)`".}
```

```text
Deletes the items of a sequence `s` at positions `first..last`
(including both ends of the range).
This modifies `s` itself, it does not return a copy.
```

## func insert

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L610) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-dcd002907ae2)

```nim
func insert[T](dest: var seq[T], src: openArray[T], pos = 0)
```

```text
Inserts items from `src` into `dest` at position `pos`. This modifies
`dest` itself, it does not return a copy.

Note that the elements of `src` and `dest` must be of the same type.
```

## template filterIt

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L644) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-3fb308a06bdd)

```nim
template filterIt(s, pred: untyped): untyped
```

```text
Returns a new sequence with all the items of `s` that fulfill the
predicate `pred`.

Unlike the `filter proc<#filter,openArray[T],proc(T)>`_ and
`filter iterator<#filter.i,openArray[T],proc(T)>`_,
the predicate needs to be an expression using the `it` variable
for testing, like: `filterIt("abcxyz", it == 'x')`.

Instead of using `mapIt` and `filterIt`, consider using the `collect` macro
from the `sugar` module.

**See also:**
* `sugar.collect macro<sugar.html#collect.m%2Cuntyped%2Cuntyped>`_
* `filter proc<#filter,openArray[T],proc(T)>`_
* `filter iterator<#filter.i,openArray[T],proc(T)>`_
```

## template keepItIf

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L674) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-8cbc70e57b97)

```nim
template keepItIf(varSeq: seq, pred: untyped)
```

```text
Keeps the items in the passed sequence (must be declared as a `var`)
if they fulfill the predicate.

Unlike the `keepIf proc<#keepIf,seq[T],proc(T)>`_,
the predicate needs to be an expression using
the `it` variable for testing, like: `keepItIf("abcxyz", it == 'x')`.

**See also:**
* `keepIf proc<#keepIf,seq[T],proc(T)>`_
* `filterIt template<#filterIt.t,untyped,untyped>`_
```

## proc all

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L722) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-62cd59401de9)

```nim
proc all[T](s: openArray[T], pred: proc(x: T): bool {.closure.}): bool {.effectsOf: pred.}
```

```text
Iterates through a container and checks if every item fulfills the
predicate.

**See also:**
* `allIt template<#allIt.t,untyped,untyped>`_
* `any proc<#any,openArray[T],proc(T)>`_
```

## template allIt

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L740) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-e44e1240dbd6)

```nim
template allIt(s, pred: untyped): bool
```

```text
Iterates through a container and checks if every item fulfills the
predicate.

Unlike the `all proc<#all,openArray[T],proc(T)>`_,
the predicate needs to be an expression using
the `it` variable for testing, like: `allIt("abba", it == 'a')`.

**See also:**
* `all proc<#all,openArray[T],proc(T)>`_
* `anyIt template<#anyIt.t,untyped,untyped>`_
```

## proc any

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L764) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-428e3bdbdcda)

```nim
proc any[T](s: openArray[T], pred: proc(x: T): bool {.closure.}): bool {.effectsOf: pred.}
```

```text
Iterates through a container and checks if at least one item
fulfills the predicate.

**See also:**
* `anyIt template<#anyIt.t,untyped,untyped>`_
* `all proc<#all,openArray[T],proc(T)>`_
```

## template anyIt

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L782) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-934d7705ab25)

```nim
template anyIt(s, pred: untyped): bool
```

```text
Iterates through a container and checks if at least one item
fulfills the predicate.

Unlike the `any proc<#any,openArray[T],proc(T)>`_,
the predicate needs to be an expression using
the `it` variable for testing, like: `anyIt("abba", it == 'a')`.

**See also:**
* `any proc<#any,openArray[T],proc(T)>`_
* `allIt template<#allIt.t,untyped,untyped>`_
```

## template toSeq

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L847) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-eba8ed039b40)

```nim
template toSeq(iter: untyped): untyped
```

```text
Transforms any iterable (anything that can be iterated over, e.g. with
a for-loop) into a sequence.
```

## template foldl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L885) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-20f732ce3baf)

```nim
template foldl(sequence, operation: untyped): untyped
```

```text
Template to fold a sequence from left to right, returning the accumulation.

The sequence is required to have at least a single element. Debug versions
of your program will assert in this situation but release versions will
happily go ahead. If the sequence has a single element it will be returned
without applying `operation`.

The `operation` parameter should be an expression which uses the
variables `a` and `b` for each step of the fold. Since this is a left
fold, for non associative binary operations like subtraction think that
the sequence of numbers 1, 2 and 3 will be parenthesized as (((1) - 2) -
3).

**See also:**
* `foldl template<#foldl.t,,,>`_ with a starting parameter
* `foldr template<#foldr.t,untyped,untyped>`_
```

## template foldl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L934) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-1cfffd575e2d)

```nim
template foldl(sequence, operation, first): untyped
```

```text
Template to fold a sequence from left to right, returning the accumulation.

This version of `foldl` gets a **starting parameter**. This makes it possible
to accumulate the sequence into a different type than the sequence elements.

The `operation` parameter should be an expression which uses the variables
`a` and `b` for each step of the fold. The `first` parameter is the
start value (the first `a`) and therefore defines the type of the result.

**See also:**
* `foldr template<#foldr.t,untyped,untyped>`_
```

## template foldr

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L961) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-2d596d77040e)

```nim
template foldr(sequence, operation: untyped): untyped
```

```text
Template to fold a sequence from right to left, returning the accumulation.

The sequence is required to have at least a single element. Debug versions
of your program will assert in this situation but release versions will
happily go ahead. If the sequence has a single element it will be returned
without applying `operation`.

The `operation` parameter should be an expression which uses the
variables `a` and `b` for each step of the fold. Since this is a right
fold, for non associative binary operations like subtraction think that
the sequence of numbers 1, 2 and 3 will be parenthesized as (1 - (2 -
(3))).

**See also:**
* `foldl template<#foldl.t,untyped,untyped>`_
* `foldl template<#foldl.t,,,>`_ with a starting parameter
```

## template mapIt

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L1003) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-b0d352ba3834)

```nim
template mapIt(s: typed, op: untyped): untyped
```

```text
Returns a new sequence with the results of the `op` proc applied to every
item in the container `s`.

Since the input is not modified you can use it to
transform the type of the elements in the input container.

The template injects the `it` variable which you can use directly in an
expression.

Instead of using `mapIt` and `filterIt`, consider using the `collect` macro
from the `sugar` module.

**See also:**
* `sugar.collect macro<sugar.html#collect.m%2Cuntyped%2Cuntyped>`_
* `map proc<#map,openArray[T],proc(T)>`_
* `applyIt template<#applyIt.t,untyped,untyped>`_ for the in-place version
```

## template applyIt

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L1068) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-ca53e97817de)

```nim
template applyIt(varSeq, op: untyped)
```

```text
Convenience template around the mutable `apply` proc to reduce typing.

The template injects the `it` variable which you can use directly in an
expression. The expression has to return the same type as the elements
of the sequence you are mutating.

**See also:**
* `apply proc<#apply,openArray[T],proc(T)_2>`_
* `mapIt template<#mapIt.t,typed,untyped>`_
```

## template newSeqWith

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L1089) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-919b69bea58f)

```nim
template newSeqWith(len: int, init: untyped): untyped
```

```text
Creates a new `seq` of length `len`, calling `init` to initialize
each value of the seq.

Useful for creating "2D" seqs - seqs containing other seqs
or to populate fields of the created seq.
```

## macro mapLiterals

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L1130) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-6ec7bce64716)

```nim
macro mapLiterals(constructor, op: untyped; nested = true): untyped
```

```text
Applies `op` to each of the **atomic** literals like `3`
or `"abc"` in the specified `constructor` AST. This can
be used to map every array element to some target type:
```

## iterator items

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/sequtils.nim#L1156) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-5bcacc6f2c56.html#s-4bd7f3380292)

```nim
iterator items[T](xs: iterator: T): T
```

```text
Iterates over each element yielded by a closure iterator. This may
not seem particularly useful on its own, but this allows closure
iterators to be used by the mapIt, filterIt, allIt, anyIt, etc.
templates.
```
