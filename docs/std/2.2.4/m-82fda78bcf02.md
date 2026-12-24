# std/critbits — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/critbits

from std/sequtils import toSeq

var critbitAsSet: CritBitTree[void] = ["kitten", "puppy"].toCritBitTree
doAssert critbitAsSet.len == 2
critbitAsSet.incl("")
doAssert "" in critbitAsSet
critbitAsSet.excl("")
doAssert "" notin critbitAsSet
doAssert toSeq(critbitAsSet.items) == @["kitten", "puppy"]
let same = ["puppy", "kitten", "puppy"].toCritBitTree
doAssert toSeq(same.keys) == toSeq(critbitAsSet.keys)

var critbitAsDict: CritBitTree[int] = {"key1": 42}.toCritBitTree
doAssert critbitAsDict.len == 1
critbitAsDict["key2"] = 0
doAssert "key2" in critbitAsDict
doAssert critbitAsDict["key2"] == 0
critbitAsDict.excl("key1")
doAssert "key1" notin critbitAsDict
doAssert toSeq(critbitAsDict.pairs) == @[("key2", 0)]
```

## type CritBitTree

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L54) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-912a7a3d5b15)

```nim
type CritBitTree[T] = object
```

```text
The crit bit tree can either be used
as a mapping from strings to
some type `T` or as a set of
strings if `T` is `void`.
```

## func len

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L61) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-03ad9f9e79ec)

```nim
func len[T](c: CritBitTree[T]): int {.inline.}
```

```text
Returns the number of elements in `c` in O(1).
```

## func contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L79) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-c19071b876eb)

```nim
func contains[T](c: CritBitTree[T], key: string): bool {.inline.}
```

```text
Returns true if `c` contains the given `key`.
```

## func hasKey

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L88) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-053a42841f2c)

```nim
func hasKey[T](c: CritBitTree[T], key: string): bool {.inline.}
```

```text
Alias for `contains <#contains,CritBitTree[T],string>`_.
```

## proc excl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L166) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-9107b085cfc7)

```nim
proc excl[T](c: var CritBitTree[T], key: string)
```

```text
Removes `key` (and its associated value) from the set `c`.
If the `key` does not exist, nothing happens.

**See also:**
* `incl proc <#incl,CritBitTree[void],string>`_
* `incl proc <#incl,CritBitTree[T],string,T>`_
```

## proc missingOrExcl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L181) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-669391a56e91)

```nim
proc missingOrExcl[T](c: var CritBitTree[T], key: string): bool
```

```text
Returns true if `c` does not contain the given `key`. If the key
does exist, `c.excl(key)` is performed.

**See also:**
* `excl proc <#excl,CritBitTree[T],string>`_
* `containsOrIncl proc <#containsOrIncl,CritBitTree[T],string,T>`_
* `containsOrIncl proc <#containsOrIncl,CritBitTree[void],string>`_
```

## proc containsOrIncl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L203) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-f870dd11fb2b)

```nim
proc containsOrIncl[T](c: var CritBitTree[T], key: string, val: sink T): bool
```

```text
Returns true if `c` contains the given `key`. If the key does not exist,
`c[key] = val` is performed.

**See also:**
* `incl proc <#incl,CritBitTree[void],string>`_
* `incl proc <#incl,CritBitTree[T],string,T>`_
* `containsOrIncl proc <#containsOrIncl,CritBitTree[void],string>`_
* `missingOrExcl proc <#missingOrExcl,CritBitTree[T],string>`_
```

## proc containsOrIncl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L229) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-9d23ffdf631f)

```nim
proc containsOrIncl(c: var CritBitTree[void], key: string): bool
```

```text
Returns true if `c` contains the given `key`. If the key does not exist,
it is inserted into `c`.

**See also:**
* `incl proc <#incl,CritBitTree[void],string>`_
* `incl proc <#incl,CritBitTree[T],string,T>`_
* `containsOrIncl proc <#containsOrIncl,CritBitTree[T],string,T>`_
* `missingOrExcl proc <#missingOrExcl,CritBitTree[T],string>`_
```

## proc inc

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L252) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-478d74f21110)

```nim
proc inc(c: var CritBitTree[int]; key: string, val: int = 1)
```

```text
Increments `c[key]` by `val`.
```

## proc incl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L263) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-5785908589d6)

```nim
proc incl(c: var CritBitTree[void], key: string)
```

```text
Includes `key` in `c`.

**See also:**
* `excl proc <#excl,CritBitTree[T],string>`_
* `incl proc <#incl,CritBitTree[T],string,T>`_
```

## proc incl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L276) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-e2d9cffd407e)

```nim
proc incl[T](c: var CritBitTree[T], key: string, val: sink T)
```

```text
Inserts `key` with value `val` into `c`.

**See also:**
* `excl proc <#excl,CritBitTree[T],string>`_
* `incl proc <#incl,CritBitTree[void],string>`_
```

## proc \[\]=

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L290) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-0716749beb47)

```nim
proc `[]=`[T](c: var CritBitTree[T], key: string, val: sink T)
```

```text
Alias for `incl <#incl,CritBitTree[T],string,T>`_.

**See also:**
* `[] proc <#[],CritBitTree[T],string>`_
* `[] proc <#[],CritBitTree[T],string_2>`_
```

## func \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L306) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-6bd964ab13a7)

```nim
func `[]`[T](c: CritBitTree[T], key: string): lent T {.inline.}
```

```text
Retrieves the value at `c[key]`. If `key` is not in `t`, the
`KeyError` exception is raised. One can check with `hasKey` whether
the key exists.

**See also:**
* `[] proc <#[],CritBitTree[T],string_2>`_
* `[]= proc <#[]=,CritBitTree[T],string,T>`_
```

## func \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L316) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-5cac0db5dc94)

```nim
func `[]`[T](c: var CritBitTree[T], key: string): var T {.inline.}
```

```text
Retrieves the value at `c[key]`. The value can be modified.
If `key` is not in `t`, the `KeyError` exception is raised.

**See also:**
* `[] proc <#[],CritBitTree[T],string>`_
* `[]= proc <#[]=,CritBitTree[T],string,T>`_
```

## iterator keys

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L338) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-8027da4415d1)

```nim
iterator keys[T](c: CritBitTree[T]): string
```

```text
Yields all keys in lexicographical order.
```

## iterator values

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L348) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-15788990a423)

```nim
iterator values[T](c: CritBitTree[T]): lent T
```

```text
Yields all values of `c` in the lexicographical order of the
corresponding keys.

**See also:**
* `mvalues iterator <#mvalues.i,CritBitTree[T]>`_
```

## iterator mvalues

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L362) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-793c10ac27a4)

```nim
iterator mvalues[T](c: var CritBitTree[T]): var T
```

```text
Yields all values of `c` in the lexicographical order of the
corresponding keys. The values can be modified.

**See also:**
* `values iterator <#values.i,CritBitTree[T]>`_
```

## iterator items

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L370) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-6712dd1c96aa)

```nim
iterator items[T](c: CritBitTree[T]): string
```

```text
Alias for `keys <#keys.i,CritBitTree[T]>`_.
```

## iterator pairs

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L374) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-9c0dd14941e6)

```nim
iterator pairs[T](c: CritBitTree[T]): tuple[key: string, val: T]
```

```text
Yields all `(key, value)`-pairs of `c` in the lexicographical order of the
corresponding keys.

**See also:**
* `mpairs iterator <#mpairs.i,CritBitTree[T]>`_
```

## iterator mpairs

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L388) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-7fba8247fba7)

```nim
iterator mpairs[T](c: var CritBitTree[T]): tuple[key: string, val: var T]
```

```text
Yields all `(key, value)`-pairs of `c` in the lexicographical order of the
corresponding keys. The yielded values can be modified.

**See also:**
* `pairs iterator <#pairs.i,CritBitTree[T]>`_
```

## iterator keysWithPrefix

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L410) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-69cd3f6c95d7)

```nim
iterator keysWithPrefix[T](c: CritBitTree[T], prefix: string): string
```

```text
Yields all keys starting with `prefix`.
```

## iterator valuesWithPrefix

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L421) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-0302e614f391)

```nim
iterator valuesWithPrefix[T](c: CritBitTree[T], prefix: string): lent T
```

```text
Yields all values of `c` starting with `prefix` of the
corresponding keys.

**See also:**
* `mvaluesWithPrefix iterator <#mvaluesWithPrefix.i,CritBitTree[T],string>`_
```

## iterator mvaluesWithPrefix

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L436) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-c7e5efa14dfd)

```nim
iterator mvaluesWithPrefix[T](c: var CritBitTree[T], prefix: string): var T
```

```text
Yields all values of `c` starting with `prefix` of the
corresponding keys. The values can be modified.

**See also:**
* `valuesWithPrefix iterator <#valuesWithPrefix.i,CritBitTree[T],string>`_
```

## iterator itemsWithPrefix

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L445) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-007019f40247)

```nim
iterator itemsWithPrefix[T](c: CritBitTree[T], prefix: string): string
```

```text
Alias for `keysWithPrefix <#keysWithPrefix.i,CritBitTree[T],string>`_.
```

## iterator pairsWithPrefix

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L450) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-50b640ef65c3)

```nim
iterator pairsWithPrefix[T](c: CritBitTree[T], prefix: string): tuple[key: string, val: T]
```

```text
Yields all (key, value)-pairs of `c` starting with `prefix`.

**See also:**
* `mpairsWithPrefix iterator <#mpairsWithPrefix.i,CritBitTree[T],string>`_
```

## iterator mpairsWithPrefix

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L465) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-12198d19a7a6)

```nim
iterator mpairsWithPrefix[T](c: var CritBitTree[T], prefix: string): tuple[key: string, val: var T]
```

```text
Yields all (key, value)-pairs of `c` starting with `prefix`.
The yielded values can be modified.

**See also:**
* `pairsWithPrefix iterator <#pairsWithPrefix.i,CritBitTree[T],string>`_
```

## func $

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L475) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-399d54f0e47a)

```nim
func `$`[T](c: CritBitTree[T]): string
```

```text
Turns `c` into a string representation.
```

## func commonPrefixLen

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L508) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-b85f50d11a8c)

```nim
func commonPrefixLen[T](c: CritBitTree[T]): int {.inline, since((1, 3)).}
```

```text
Returns the length of the longest common prefix of all keys in `c`.
If `c` is empty, returns 0.
```

## proc toCritBitTree

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L524) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-64b1ed142e3f)

```nim
proc toCritBitTree[T](pairs: sink openArray[(string, T)]): CritBitTree[T] {.since: (1, 3).}
```

```text
Creates a new `CritBitTree` that contains the given `pairs`.
```

## proc toCritBitTree

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/collections/critbits.nim#L532) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-82fda78bcf02.html#s-5d4f21b73080)

```nim
proc toCritBitTree(items: sink openArray[string]): CritBitTree[void] {.since: (1, 3).}
```

```text
Creates a new `CritBitTree` that contains the given `items`.
```
