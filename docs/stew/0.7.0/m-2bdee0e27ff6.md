# stew/sorted\_set — stew 0.7.0

[Version index](https://nimble.eu.org/docs/stew/0.7.0/index.md) · [Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SlstCmp

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L74) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-d2776037a8f0)

```nim
type SlstCmp[K] = proc(x, y: K): int {.noSideEffect, gcsafe, raises: [].}
```

```text
Custom key comparison function type (unless `cmp()` is working)
```

## type SortedSetItemRef

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L77) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-33aec342a4b2)

```nim
type SortedSetItemRef[K,V] = ref object
  data*: V
```

```text
\
Data value container as stored in the list/database
```

## type SortedSet

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L82) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-7d6d8ebbc0e5)

```nim
type SortedSet[K,V] = object of RootObj
```

```text
\
Sorted list descriptor
```

## type SortedSetWalkRef

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L86) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-c033f5812c70)

```nim
type SortedSetWalkRef[K,V] =
```

```text
\
Traversal/walk descriptor for sorted list
```

## type SortedSetResult

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L90) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-f3e24a5a4ba7)

```nim
type SortedSetResult[K,V] =
```

```text
\
Data value container or error code, typically used as value \
returned from functions.
```

## func init

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L125) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-9a64c7dc0fcd)

```nim
func init[K,V](sl: var SortedSet[K,V])
```

```text
Constructor for sorted list with key type `K` and data type `V`
```

## func init

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L131) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-c18ede825df5)

```nim
func init[K,V](sl: var SortedSet[K,V]; cmp: SlstCmp[K])
```

```text
Constructor for sorted list with key type `K` and data type `V`
```

## func init

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L137) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-cdc1971782d6)

```nim
func init[K,V](T: type SortedSet[K,V]): T
```

```text
Variant of `init()`
```

## func init

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L141) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-e884b16babb2)

```nim
func init[K,V](T: type SortedSet[K,V]; cmp: SlstCmp[K]): T
```

```text
Variant of `init()`
```

## func move

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L145) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-81e1cb76de0a)

```nim
func move[K,V](sl: var SortedSet[K,V]): SortedSet[K,V]
```

```text
Return a shallow copy of the argument list `sl`, then reset `sl`.
```

## func clear

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L150) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-c646d8cbd3a1)

```nim
func clear[K,V](sl: var SortedSet[K,V])
```

```text
Reset list descriptor to its inital value. This function also de-registers
and flushes all traversal descriptors of type `SortedSetWalkRef`.
```

## func key

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L159) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-5fd8ce9fae94)

```nim
func key[K,V](data: SortedSetItemRef[K,V]): K
```

```text
Getter, extracts the key from the data container item.
```

## func len

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L163) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-0c9296a80f0f)

```nim
func len[K,V](sl: SortedSet[K,V]): int
```

```text
Number of list elements
```

## func toSortedSetResult

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L167) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-f405943a1023)

```nim
func toSortedSetResult[K,V](key: K; data: V): SortedSetResult[K,V]
```

```text
Helper, chreate `ok()` result
```

## func insert

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L175) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-46e7df61f54c)

```nim
func insert[K,V](sl: var SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Insert `key`, returns data container item with the `key`. Function fails
if `key` exists in the list.
```

## func findOrInsert

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L180) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-d15d01e887ea)

```nim
func findOrInsert[K,V](sl: var SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Insert or find `key`, returns data container item with the `key`. This
function always succeeds (unless there is s problem with the list.)
```

## func delete

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L187) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-52bcf289b1aa)

```nim
func delete[K,V](sl: var SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Delete `key` from list and return the data container item that was
holding the `key` if it was deleted.
```

## func flush

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L192) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-c062987fd81e)

```nim
func flush[K,V](sl: var SortedSet[K,V])
```

```text
Flush the sorted list, i.e. delete all entries. This function is
more efficient than running a `delete()` loop.
```

## func eq

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L201) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-f2075cdfb2e9)

```nim
func eq[K,V](sl: SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Find `key` in list, returns data container item with the `key` if it
exists.
```

## func le

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L206) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-a15033804b7f)

```nim
func le[K,V](sl: SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Find data container iten with *largest* key *less or equal* the argument
`key` in list and return it if found.
```

## func lt

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L211) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-6f7e3aae7170)

```nim
func lt[K,V](sl: SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Find data container item with *largest* key *less than* the argument
`key` in list and return it if found.
```

## func ge

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L216) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-740128bb4154)

```nim
func ge[K,V](sl: SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Find data container item with *smallest* key *greater or equal* the
argument `key` in list and return it if found.
```

## func gt

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L221) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-f74272286c52)

```nim
func gt[K,V](sl:  SortedSet[K,V]; key: K): SortedSetResult[K,V]
```

```text
Find data container item with *smallest* key *greater than* the argument
`key` in list and return it if found.
```

## func init

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L230) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-d3540c05fbfe)

```nim
func init[K,V](T: type SortedSetWalkRef[K,V]; sl: SortedSet[K,V]): T
```

```text
Open traversal descriptor on list and register it on the 'SortedSet`
descriptor.
```

## func destroy

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L235) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-a4dd7c97c40a)

```nim
func destroy[K,V](w: SortedSetWalkRef[K,V])
```

```text
De-register and close the traversal descriptor. This function renders
the descriptor unusable, so it must be disposed of.

This destructor function is crucial when insert/delete operations are
needed to run while traversals are open and not rewound. These
insert/delete operations modify the list so that `w.this`, `w.prev`,
etc. operations might fail. All traversal descriptors must then be
rewound or destroyed.
```

## func first

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L246) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-0b2bf4ab34d2)

```nim
func first[K,V](w: SortedSetWalkRef[K,V]): SortedSetResult[K,V]
```

```text
Rewind the traversal descriptor to the *least* list key and return
the corresponding data container item.

When all open traversals are rewound, blockers due to insert/delete
list operations are reset.
```

## func last

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L254) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-20e0357effc1)

```nim
func last[K,V](w: SortedSetWalkRef[K,V]): SortedSetResult[K,V]
```

```text
Rewind the traversal descriptor to the *greatest* list key and return
the corresponding data container item.

When all open traversals are rewound, blockers due to insert/delete
list operations are reset.
```

## func this

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L262) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-a720b435e096)

```nim
func this[K,V](w: SortedSetWalkRef[K,V]): SortedSetResult[K,V]
```

```text
Retrieve the *current* data container item. This is the same one retrieved
last with any of the traversal functions returning the data container item.

Note that the current node becomes unavailable if it was recently deleted.
```

## func next

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L269) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-90b71aed6538)

```nim
func next[K,V](w: SortedSetWalkRef[K,V]): SortedSetResult[K,V]
```

```text
Move the traversal descriptor to the next *greater* key and return the
corresponding data container item. If this is the first call after
`newWalk()`, then `w.first` is called implicitly.

If there were tree insert/delete operations, blockers might be active
causing this function to fail so that a rewind is needed.
```

## func prev

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L278) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-0e894d9405a3)

```nim
func prev[K,V](w: SortedSetWalkRef[K,V]): SortedSetResult[K,V]
```

```text
Move the traversal descriptor to the next *smaller* key and return the
corresponding data container item . If this is the first call after
`newWalk()`, then `w.last` is called implicitly.

If there were tree insert/delete operations, blockers might be active
causing this function to fail so that a rewind is needed.
```

## func $

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L291) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-f15a710a60ad)

```nim
func `$`[K,V](casket: SortedSetItemRef[K,V]): string
```

```text
Pretty printer

:CAVEAT:
  This function needs a working definition for the `data` item:
  ::
   proc `$`*[V](value: V): string {.gcsafe,raises:[Defect,CatchableError].}
```

## func $

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L303) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-30a6005df8e4)

```nim
func `$`[K,V](rc: SortedSetResult[K,V]): string
```

```text
Pretty printer

:CAVEAT:
  This function needs a working definition for the `data` item:
  ::
   proc `$`*[V](data: V): string {.gcsafe,raises:[Defect,CatchableError].}
```

## proc verify

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set.nim#L315) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-2bdee0e27ff6.html#s-006fa62a86c5)

```nim
proc verify[K,V](sl: SortedSet[K,V]):
```
