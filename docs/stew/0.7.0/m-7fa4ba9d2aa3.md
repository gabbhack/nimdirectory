# stew/sorted\_set/rbtree\_desc — stew 0.7.0

[Version index](https://nimble.eu.org/docs/stew/0.7.0/index.md) · [Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const rbTreeReBalancedFlag

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L77) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-51617be58e9a)

```nim
const rbTreeReBalancedFlag = 1
```

## const rbTreeNodesDeletedFlag

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L78) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-b37a3cd88335)

```nim
const rbTreeNodesDeletedFlag = 2
```

## const rbTreeFlushDataFlag

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L79) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-26c59c098eb8)

```nim
const rbTreeFlushDataFlag = 4
```

## type RbCmpFn

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L82) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-adbb2d469a87)

```nim
type RbCmpFn[C,K] =
```

```text
\
A function of this type compares a `casket` argument against the `key` \
argument.
The function returns either zero, a positive, or a negaitve integer not
unlike `cmp()` for integers or strings. This type of function is used
for organising the red-black tree in a sorted manner.
```

## type RbMkcFn

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L90) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-450297803e0f)

```nim
type RbMkcFn[C,K] =
```

```text
\
A function of this type creates a new object `C` from argument key `K`.
Given a pair of functions `(cmp,mkc)` of respective types
`(RbCmpFn,RbMkcFn)`, the function `mkc` must satisfy
::
  cmp(mkc(key),key) == 0

which is taken for granted and *not* verified by the red-black tree
functions. Also, `mkc()` must be injective, i.e.
::
  key != key'  =>  mkc(key) != mkc(key')

Once generated, the value `mkc(key)` of type `C` will be made
accessible by the API so that it can be modified but it must be made
certain that no modification changes the reverse image of `mkc()`,
i.e. for every modification `mod:C -> C` the following must hold
::
  cmp(mod(mkc(key)),key) == 0

A trivial example for `mkc()` would be to return a copy of the argument
key and consider it read-only.
```

## type RbInfo

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L113) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-90692a85decd)

```nim
type RbInfo = enum
```

```text
\
Used as code error compinent in `RbResult` function return code.
```

## type RbDir

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L134) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-7ed127f88734)

```nim
type RbDir = enum
```

```text
\
Node link direction, array index.
The red-black tree implementation here also requires implicit colour
value encodings `false` for black and `true` for red (see getters
`isRed()`, `toDir()`, `not()`, and the `isRed=()` setter.)
```

## type RbResult

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L142) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-9891a361ce12)

```nim
type RbResult[C] =
```

```text
\
Combined function return code, data value or errror code.
```

## type RbNodeRef

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L146) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-ce98175cd552)

```nim
type RbNodeRef[C] = ref object
  link*: array[RbDir,RbNodeRef[C]]
  casket*: C
```

```text
\
Node with value container, main component of a red-black tree.
These nodes build up the red-black tree (see
`eternally confuzzled <https://archive.is/miDT>`_.)
```

## type RbTreeRef

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L154) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-d5db5974c876)

```nim
type RbTreeRef[C,K] = ref object of RootObj
  root*: RbNodeRef[C]
  cache*: RbNodeRef[C]
  size*: int
  dirty*: int
  walks*: Table[uint,RbWalkRef[C,K]]
```

```text
\
Red-black tree descriptor object
```

## type RbWalkRef

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L165) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-25c5124d3272)

```nim
type RbWalkRef[C,K] = ref object of RootObj
  id*: uint
  tree*: RbTreeRef[C,K]
  node*: RbNodeRef[C]
  path*: seq[RbNodeRef[C]]
  top*: int
  start*: bool
  stop*: bool
```

```text
\
Traversal descriptor for a red-black tree
```

## func newRbTreeRef

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L181) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-bebc1d49a0da)

```nim
func newRbTreeRef[C,K](cmp: RbCmpFn[C,K]; mkc: RbMkcFn[C,K]): RbTreeRef[C,K]
```

```text
Constructor. Create generic red-black tree descriptor for data container
type `C` and key type `K`. Details about the function arguments `cmpFn`
and `mkcFn` are documented with the type definitions of `RbCmpFn` and
`RbMkcFn`.
```

## func newWalkId

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L193) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-b68bfbfd6e7f)

```nim
func newWalkId[C,K](rbt: RbTreeRef[C,K]): uint {.inline.}
```

```text
Generate new free walk ID, returns zero in (theoretical) case all other
IDs are exhausted.
```

## func cmp

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L210) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-aff5175e9eab)

```nim
func cmp[C,K](rbt: RbTreeRef[C,K]; casket: C; key: K): int {.inline.}
```

```text
See introduction for an explanation of opaque argument types `C` and `D`,
and the type definition for `RbCmpFn` for properties of this function.
```

## func mkc

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L215) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-342de82921b7)

```nim
func mkc[C,K](rbt: RbTreeRef[C,K]; key: K): C {.inline.}
```

```text
See introduction for an explanation of opaque argument/return types `C`
and `D`, and the type definition for `RbMkdFn` for properties of this
function.
```

## func linkLeft

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L225) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-8782cafe3528)

```nim
func linkLeft[C](node: RbNodeRef[C]): RbNodeRef[C] {.inline.}
```

```text
Getter, shortcut for `node.link[rbLeft]`
```

## func linkRight

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L229) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-b23e2ee8b465)

```nim
func linkRight[C](node: RbNodeRef[C]): RbNodeRef[C] {.inline.}
```

```text
Getter, shortcut for `node.link[rbRight]`
```

## func isRed

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L233) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-f6b61cf08d97)

```nim
func isRed[C](node: RbNodeRef[C]): bool {.inline.}
```

```text
Getter, `true` if node colour is read.
```

## func linkLeft=

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L241) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-f7e6e09026cc)

```nim
func `linkLeft=`[C](node, child: RbNodeRef[C]) {.inline.}
```

```text
Getter, shortcut for `node.link[rbLeft] = child`
```

## func linkRight=

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L245) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-d09cf135e1e3)

```nim
func `linkRight=`[C](node, child: RbNodeRef[C]) {.inline.}
```

```text
Getter, shortcut for `node.link[rbRight] = child`
```

## func isRed=

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L249) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-42124f65a1ad)

```nim
func `isRed=`[C](node: RbNodeRef[C]; value: bool) {.inline.}
```

```text
Setter, `true` sets red node colour.
```

## func not

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L257) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-9e1762d3f0eb)

```nim
func `not`(d: RbDir): RbDir {.inline.}
```

```text
Opposite direction of argument `d`.
```

## func toDir

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L261) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-4be732d7e2f9)

```nim
func toDir(b: bool): RbDir {.inline.}
```

```text
Convert to link diection `rbLeft` (false) or `rbRight` (true).
```

## func $

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L269) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-c19aa5fdf412)

```nim
func `$`[C](node: RbNodeRef[C]): string
```

```text
Pretty printer, requres `$()` for type `C` to be known.
```

## func $

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L281) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-60c7b363b7a1)

```nim
func `$`[C,K](rbt: RbTreeRef[C,K]): string
```

```text
Pretty printer
```

## func $

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_desc.nim#L290) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-7fa4ba9d2aa3.html#s-887bc55de8d7)

```nim
func `$`[C,K](w: RbWalkRef[C,K]): string
```

```text
Pretty printer
```
