# std/macrocache — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/macrocache

import std/macros

const mcTable = CacheTable"myTable"
const mcSeq = CacheSeq"mySeq"
const mcCounter = CacheCounter"myCounter"

static:
  # add new key "val" with the value `myval`
  let myval = newLit("hello ic")
  mcTable["val"] = myval
  assert mcTable["val"].kind == nnkStrLit

# Can access the same cache from different static contexts
# All the information is retained
static:
  # get value from `mcTable` and add it to `mcSeq`
  mcSeq.add(mcTable["val"])
  assert mcSeq.len == 1

static:
  assert mcSeq[0].strVal == "hello ic"

  # increase `mcCounter` by 3
  mcCounter.inc(3)
  assert mcCounter.value == 3
```

## type CacheSeq

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L51) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-80e8c67288b8)

```nim
type CacheSeq = distinct string
```

```text
Compile-time sequence of `NimNode`s.
```

## type CacheTable

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L53) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-faeb383676b0)

```nim
type CacheTable = distinct string
```

```text
Compile-time table of key-value pairs.

Keys are `string`s and values are `NimNode`s.
```

## type CacheCounter

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L57) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-61dd749abd31)

```nim
type CacheCounter = distinct string
```

```text
Compile-time counter, uses `int` for storing the count.
```

## proc value

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L60) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-c7ec18f58df0)

```nim
proc value(c: CacheCounter): int {.magic: "NccValue".}
```

```text
Returns the value of a counter `c`.
```

## proc inc

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L71) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-c2056c609dc7)

```nim
proc inc(c: CacheCounter; by = 1) {.magic: "NccInc".}
```

```text
Increments the counter `c` with the value `by`.
```

## proc add

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L81) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-62e9a38483db)

```nim
proc add(s: CacheSeq; value: NimNode) {.magic: "NcsAdd".}
```

```text
Adds `value` to `s`.
```

## proc incl

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L94) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-f9169b485929)

```nim
proc incl(s: CacheSeq; value: NimNode) {.magic: "NcsIncl".}
```

```text
Adds `value` to `s`.

.. hint:: This doesn't do anything if `value` is already in `s`.
```

## proc len

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L109) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-4f4ee643cee2)

```nim
proc len(s: CacheSeq): int {.magic: "NcsLen".}
```

```text
Returns the length of `s`.
```

## proc \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L123) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-81f3733e54e2)

```nim
proc `[]`(s: CacheSeq; i: int): NimNode {.magic: "NcsAt".}
```

```text
Returns the `i`th value from `s`.
```

## proc \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L133) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-106187f51217)

```nim
proc `[]`(s: CacheSeq; i: BackwardsIndex): NimNode
```

```text
Returns the `i`th last value from `s`.
```

## iterator items

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L146) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-99fd73b11409)

```nim
iterator items(s: CacheSeq): NimNode
```

```text
Iterates over each item in `s`.
```

## proc \[\]=

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L162) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-96596b894422)

```nim
proc `[]=`(t: CacheTable; key: string, value: NimNode) {.magic: "NctPut".}
```

```text
Inserts a `(key, value)` pair into `t`.

.. warning:: `key` has to be unique! Assigning `value` to a `key` that is already
  in the table will result in a compiler error.
```

## proc len

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L178) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-327b6dab9b2c)

```nim
proc len(t: CacheTable): int {.magic: "NctLen".}
```

```text
Returns the number of elements in `t`.
```

## proc \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L188) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-db49982d7165)

```nim
proc `[]`(t: CacheTable; key: string): NimNode {.magic: "NctGet".}
```

```text
Retrieves the `NimNode` value at `t[key]`.
```

## proc hasKey

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L200) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-76ed40c56b58)

```nim
proc hasKey(t: CacheTable; key: string): bool
```

```text
Returns true if `key` is in the table `t`.

See also:
* [contains proc][contains(CacheTable, string)] for use with the `in` operator
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L215) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-f73727e65ddd)

```nim
proc contains(t: CacheTable; key: string): bool {.inline.}
```

```text
Alias of [hasKey][hasKey(CacheTable, string)] for use with the `in` operator.
```

## iterator pairs

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/core/macrocache.nim#L229) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-6ec2b2ffd5df.html#s-47aca271a8d0)

```nim
iterator pairs(t: CacheTable): (string, NimNode)
```

```text
Iterates over all `(key, value)` pairs in `t`.
```
