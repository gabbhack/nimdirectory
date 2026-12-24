# std/algorithm — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/algorithm

type People = tuple
  year: int
  name: string

var a: seq[People]

a.add((2000, "John"))
a.add((2005, "Marie"))
a.add((2010, "Jane"))

# Sorting with default system.cmp
a.sort()
assert a == @[(year: 2000, name: "John"), (year: 2005, name: "Marie"),
              (year: 2010, name: "Jane")]

proc myCmp(x, y: People): int =
  cmp(x.name, y.name)

# Sorting with custom proc
a.sort(myCmp)
assert a == @[(year: 2010, name: "Jane"), (year: 2000, name: "John"),
              (year: 2005, name: "Marie")]
```

## type SortOrder

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L52) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-330c7730d5d7)

```nim
type SortOrder = enum
```

## proc \*

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L55) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-7fe71940d5f3)

```nim
proc `*`(x: int, order: SortOrder): int {.inline.}
```

```text
Flips the sign of `x` if `order == Descending`.
If `order == Ascending` then `x` is returned.

`x` is supposed to be the result of a comparator, i.e.
| `< 0` for *less than*,
| `== 0` for *equal*,
| `> 0` for *greater than*.
```

## proc fill

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L77) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-54e11ce3536d)

```nim
proc fill[T](a: var openArray[T], first, last: Natural, value: T)
```

```text
Assigns `value` to all elements of the slice `a[first..last]`.

If an invalid range is passed, it raises `IndexDefect`.
```

## proc fill

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L90) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-42f5bf8f33b3)

```nim
proc fill[T](a: var openArray[T], value: T)
```

```text
Assigns `value` to all elements of the container `a`.
```

## proc reverse

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L101) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-28eb135c81ee)

```nim
proc reverse[T](a: var openArray[T], first, last: Natural)
```

```text
Reverses the slice `a[first..last]`.

If an invalid range is passed, it raises `IndexDefect`.

**See also:**
* `reversed proc<#reversed,openArray[T],Natural,int>`_ reverse a slice and returns a `seq[T]`
* `reversed proc<#reversed,openArray[T]>`_ reverse and returns a `seq[T]`
```

## proc reverse

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L123) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-713906118fe9)

```nim
proc reverse[T](a: var openArray[T])
```

```text
Reverses the contents of the container `a`.

**See also:**
* `reversed proc<#reversed,openArray[T],Natural,int>`_ reverse a slice and returns a `seq[T]`
* `reversed proc<#reversed,openArray[T]>`_ reverse and returns a `seq[T]`
```

## proc reversed

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L138) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-4707ef1eb9e3)

```nim
proc reversed[T](a: openArray[T]): seq[T] {.inline.}
```

```text
Returns the elements of `a` in reverse order.

**See also:**
* `reverse proc<#reverse,openArray[T]>`_
```

## proc reversed

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L150) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-c2d53824e30a)

```nim
proc reversed[T](a: openArray[T], first: Natural, last: int): seq[T]
```

## proc binarySearch

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L159) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-bbfc041208c3)

```nim
proc binarySearch[T, K](a: openArray[T], key: K, cmp: proc (x: T, y: K): int {.closure.}): int {.effectsOf: cmp.}
```

```text
Binary search for `key` in `a`. Return the index of `key` or -1 if not found.
Assumes that `a` is sorted according to `cmp`.

`cmp` is the comparator function to use, the expected return values are
the same as those of system.cmp.
```

## proc binarySearch

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L210) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-e83f9611c099)

```nim
proc binarySearch[T](a: openArray[T], key: T): int
```

```text
Binary search for `key` in `a`. Return the index of `key` or -1 if not found.
Assumes that `a` is sorted.
```

## proc lowerBound

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L221) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-521010c9c66e)

```nim
proc lowerBound[T, K](a: openArray[T], key: K, cmp: proc(x: T, k: K): int {.closure.}): int {.effectsOf: cmp.}
```

```text
Returns the index of the first element in `a` that is not less than
(i.e. greater or equal to) `key`, or last if no such element is found.
In other words if you have a sorted sequence and you call
`insert(thing, elm, lowerBound(thing, elm))`
the sequence will still be sorted.
Assumes that `a` is sorted according to `cmp`.

If an invalid range is passed, it raises `IndexDefect`.

This version uses `cmp` to compare the elements.
The expected return values are the same as those of `system.cmp`.

**See also:**
* `upperBound proc<#upperBound,openArray[T],K,proc(T,K)>`_ sorted by `cmp` in the specified order
* `upperBound proc<#upperBound,openArray[T],T>`_
```

## proc lowerBound

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L257) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-36bb7c02b48d)

```nim
proc lowerBound[T](a: openArray[T], key: T): int
```

```text
Returns the index of the first element in `a` that is not less than
(i.e. greater or equal to) `key`, or last if no such element is found.
In other words if you have a sorted sequence and you call
`insert(thing, elm, lowerBound(thing, elm))`
the sequence will still be sorted.
Assumes that `a` is sorted.

This version uses the default comparison function `cmp`.

**See also:**
* `upperBound proc<#upperBound,openArray[T],K,proc(T,K)>`_ sorted by `cmp` in the specified order
* `upperBound proc<#upperBound,openArray[T],T>`_
```

## proc upperBound

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L271) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-d3077015f4d7)

```nim
proc upperBound[T, K](a: openArray[T], key: K, cmp: proc(x: T, k: K): int {.closure.}): int {.effectsOf: cmp.}
```

```text
Returns the index of the first element in `a` that is greater than
`key`, or last if no such element is found.
In other words if you have a sorted sequence and you call
`insert(thing, elm, upperBound(thing, elm))`
the sequence will still be sorted.
Assumes that `a` is sorted according to `cmp`.

If an invalid range is passed, it raises `IndexDefect`.

This version uses `cmp` to compare the elements. The expected
return values are the same as those of `system.cmp`.

**See also:**
* `lowerBound proc<#lowerBound,openArray[T],K,proc(T,K)>`_ sorted by `cmp` in the specified order
* `lowerBound proc<#lowerBound,openArray[T],T>`_
```

## proc upperBound

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L307) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-b066a35452e0)

```nim
proc upperBound[T](a: openArray[T], key: T): int
```

```text
Returns the index of the first element in `a` that is greater than
`key`, or last if no such element is found.
In other words if you have a sorted sequence and you call
`insert(thing, elm, upperBound(thing, elm))`
the sequence will still be sorted.
Assumes that `a` is sorted.

This version uses the default comparison function `cmp`.

**See also:**
* `lowerBound proc<#lowerBound,openArray[T],K,proc(T,K)>`_ sorted by `cmp` in the specified order
* `lowerBound proc<#lowerBound,openArray[T],T>`_
```

## func sort

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L368) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-b9be7f7b80fc)

```nim
func sort[T](a: var openArray[T], cmp: proc (x, y: T): int {.closure.}, order = SortOrder.Ascending) {.effectsOf: cmp.}
```

````text
Default Nim sort (an implementation of merge sort). The sorting
is guaranteed to be stable (that is, equal elements stay in the same order)
and the worst case is guaranteed to be O(n log n).
Sorts by `cmp` in the specified `order`.

The current implementation uses an iterative
mergesort to achieve this. It uses a temporary sequence of
length `a.len div 2`. If you do not wish to provide your own
`cmp`, you may use `system.cmp` or instead call the overloaded
version of `sort`, which uses `system.cmp`.

  ```nim
  sort(myIntArray, system.cmp[int])
  # do not use cmp[string] here as we want to use the specialized
  # overload:
  sort(myStrArray, system.cmp)
  ```

You can inline adhoc comparison procs with the `do notation
<manual.html#procedures-do-notation>`_. Example:

  ```nim
  people.sort do (x, y: Person) -> int:
    result = cmp(x.surname, y.surname)
    if result == 0:
      result = cmp(x.name, y.name)
  ```

**See also:**
* `sort proc<#sort,openArray[T]>`_
* `sorted proc<#sorted,openArray[T],proc(T,T)>`_ sorted by `cmp` in the specified order
* `sorted proc<#sorted,openArray[T]>`_
* `sortedByIt template<#sortedByIt.t,untyped,untyped>`_
````

## proc sort

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L421) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-916474d63eb1)

```nim
proc sort[T](a: var openArray[T], order = SortOrder.Ascending)
```

```text
Shortcut version of `sort` that uses `system.cmp[T]` as the comparison function.

**See also:**
* `sort func<#sort,openArray[T],proc(T,T)>`_
* `sorted proc<#sorted,openArray[T],proc(T,T)>`_ sorted by `cmp` in the specified order
* `sorted proc<#sorted,openArray[T]>`_
* `sortedByIt template<#sortedByIt.t,untyped,untyped>`_
```

## proc sorted

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L431) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-38dd4b683539)

```nim
proc sorted[T](a: openArray[T], cmp: proc(x, y: T): int {.closure.}, order = SortOrder.Ascending): seq[T] {.effectsOf: cmp.}
```

```text
Returns `a` sorted by `cmp` in the specified `order`.

**See also:**
* `sort func<#sort,openArray[T],proc(T,T)>`_
* `sort proc<#sort,openArray[T]>`_
* `sortedByIt template<#sortedByIt.t,untyped,untyped>`_
```

## proc sorted

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L453) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-9eb1478f9ef3)

```nim
proc sorted[T](a: openArray[T], order = SortOrder.Ascending): seq[T]
```

```text
Shortcut version of `sorted` that uses `system.cmp[T]` as the comparison function.

**See also:**
* `sort func<#sort,openArray[T],proc(T,T)>`_
* `sort proc<#sort,openArray[T]>`_
* `sortedByIt template<#sortedByIt.t,untyped,untyped>`_
```

## template sortedByIt

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L471) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-b9e203e22974)

```nim
template sortedByIt(seq1, op: untyped): untyped
```

```text
Convenience template around the `sorted` proc to reduce typing.

The template injects the `it` variable which you can use directly in an
expression.

Because the underlying `cmp()` is defined for tuples you can also do
a nested sort.

**See also:**
* `sort func<#sort,openArray[T],proc(T,T)>`_
* `sort proc<#sort,openArray[T]>`_
* `sorted proc<#sorted,openArray[T],proc(T,T)>`_ sorted by `cmp` in the specified order
* `sorted proc<#sorted,openArray[T]>`_
```

## func isSorted

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L507) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-b23d2c5ca5df)

```nim
func isSorted[T](a: openArray[T], cmp: proc(x, y: T): int {.closure.}, order = SortOrder.Ascending): bool {.effectsOf: cmp.}
```

```text
Checks to see whether `a` is already sorted in `order`
using `cmp` for the comparison. The parameters are identical
to `sort`. Requires O(n) time.

**See also:**
* `isSorted proc<#isSorted,openArray[T]>`_
```

## proc isSorted

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L534) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-191217972ac0)

```nim
proc isSorted[T](a: openArray[T], order = SortOrder.Ascending): bool
```

```text
Shortcut version of `isSorted` that uses `system.cmp[T]` as the comparison function.

**See also:**
* `isSorted func<#isSorted,openArray[T],proc(T,T)>`_
```

## proc merge

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L554) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-eea245aaa475)

```nim
proc merge[T]( result: var seq[T], x, y: openArray[T], cmp: proc(x, y: T): int {.closure.}
```

## proc merge

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L631) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-248cf5a2f444)

```nim
proc merge[T](result: var seq[T], x, y: openArray[T]) {.inline, since: (1, 5, 1).}
```

```text
Shortcut version of `merge` that uses `system.cmp[T]` as the comparison function.

**See also:**
* `merge proc<#merge,seq[T],openArray[T],openArray[T],proc(T,T)>`_
```

## proc product

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L646) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-4cb52a646225)

```nim
proc product[T](x: openArray[seq[T]]): seq[seq[T]]
```

```text
Produces the Cartesian product of the array.
Every element of the result is a combination of one element from each seq in `x`,
with the ith element coming from `x[i]`.

.. warning:: complexity may explode.
```

## proc nextPermutation

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L683) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-50253bee25f7)

```nim
proc nextPermutation[T](x: var openArray[T]): bool {.discardable.}
```

```text
Calculates the next lexicographic permutation, directly modifying `x`.
The result is whether a permutation happened, otherwise we have reached
the last-ordered permutation.

If you start with an unsorted array/seq, the repeated permutations
will **not** give you all permutations but stop with the last.

**See also:**
* `prevPermutation proc<#prevPermutation,openArray[T]>`_
```

## proc prevPermutation

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L723) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-5951b5571c3c)

```nim
proc prevPermutation[T](x: var openArray[T]): bool {.discardable.}
```

```text
Calculates the previous lexicographic permutation, directly modifying
`x`. The result is whether a permutation happened, otherwise we have
reached the first-ordered permutation.

**See also:**
* `nextPermutation proc<#nextPermutation,openArray[T]>`_
```

## proc rotateLeft

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L812) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-fdf3756241da)

```nim
proc rotateLeft[T](arg: var openArray[T]; slice: HSlice[int, int]; dist: int): int {.discardable.}
```

```text
Performs a left rotation on a range of elements. If you want to rotate
right, use a negative `dist`. Specifically, `rotateLeft` rotates
the elements at `slice` by `dist` positions.

| The element at index `slice.a + dist` will be at index `slice.a`.
| The element at index `slice.b` will be at `slice.a + dist - 1`.
| The element at index `slice.a` will be at `slice.b + 1 - dist`.
| The element at index `slice.a + dist - 1` will be at `slice.b`.

Elements outside of `slice` will be left unchanged.
The time complexity is linear to `slice.b - slice.a + 1`.
If an invalid range (`HSlice`) is passed, it raises `IndexDefect`.

`slice`
: The indices of the element range that should be rotated.

`dist`
: The distance in amount of elements that the data should be rotated.
  Can be negative, can be any number.

**See also:**
* `rotateLeft proc<#rotateLeft,openArray[T],int>`_ for a version which rotates the whole container
* `rotatedLeft proc<#rotatedLeft,openArray[T],HSlice[int,int],int>`_ for a version which returns a `seq[T]`
```

## proc rotateLeft

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L850) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-731b56cdddf9)

```nim
proc rotateLeft[T](arg: var openArray[T]; dist: int): int {.discardable.}
```

```text
Same as `rotateLeft`, but with default arguments for slice,
so that this procedure operates on the entire
`arg`, and not just on a part of it.

**See also:**
* `rotateLeft proc<#rotateLeft,openArray[T],HSlice[int,int],int>`_ for a version which rotates a range
* `rotatedLeft proc<#rotatedLeft,openArray[T],int>`_ for a version which returns a `seq[T]`
```

## proc rotatedLeft

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L870) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-dd40c4326fa6)

```nim
proc rotatedLeft[T](arg: openArray[T]; slice: HSlice[int, int], dist: int): seq[T]
```

```text
Same as `rotateLeft`, just with the difference that it does
not modify the argument. It creates a new `seq` instead.

Elements outside of `slice` will be left unchanged.
If an invalid range (`HSlice`) is passed, it raises `IndexDefect`.

`slice`
: The indices of the element range that should be rotated.

`dist`
: The distance in amount of elements that the data should be rotated.
  Can be negative, can be any number.

**See also:**
* `rotateLeft proc<#rotateLeft,openArray[T],HSlice[int,int],int>`_ for the in-place version of this proc
* `rotatedLeft proc<#rotatedLeft,openArray[T],int>`_ for a version which rotates the whole container
```

## proc rotatedLeft

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/algorithm.nim#L900) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-cbc4d5016c6d.html#s-85564613f1aa)

```nim
proc rotatedLeft[T](arg: openArray[T]; dist: int): seq[T]
```

```text
Same as `rotateLeft`, just with the difference that it does
not modify the argument. It creates a new `seq` instead.

**See also:**
* `rotateLeft proc<#rotateLeft,openArray[T],int>`_ for the in-place version of this proc
* `rotatedLeft proc<#rotatedLeft,openArray[T],HSlice[int,int],int>`_ for a version which rotates a range
```
