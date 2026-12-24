# stew/sorted\_set/rbtree\_find — stew 0.7.0

[Version index](https://nimble.eu.org/docs/stew/0.7.0/index.md) · [Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_find.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func rbTreeFindEq

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_find.nim#L21) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-ddec0b41739c.html#s-7c2c649c2bf3)

```nim
func rbTreeFindEq[C,K](rbt: RbTreeRef[C,K]; key: K): RbResult[C]
```

```text
Generic red-black tree function. Search for a data container `casket` of
type `C` in the red black tree which matches the argument `key`,
i.e. `rbt.cmp(casket,key) == 0`. If found, this data container `casket` is
returned, otherwise an error code is returned.

:Ackn:
  `jsw_rbfind()` from jsw_rbtree.c from captured C library
  `jsw_rbtree.zip <https://web.archive.org/web/20160428112900/http://eternallyconfuzzled.com/libs/jsw_rbtree.zip>`_.
```

## func rbTreeFindGe

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_find.nim#L54) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-ddec0b41739c.html#s-b8c75b9a4c18)

```nim
func rbTreeFindGe[C,K](rbt: RbTreeRef[C,K]; key: K): RbResult[C]
```

```text
Generic red-black tree function. Search for the *smallest* data container
`casket` of type `C` which is *greater or equal* to the specified argument
`key` in the red black-tree. If such a  data container is found in the
tree it is returned, otherwise an error code is returned.

If found in the tree, this data container `casket` satisfies
`0 <= cmp(casket,key)` and there is no *smaller* data container relative
to `casket` in the red-black tree satisfying this condition.


For a more formal reasoning of *smaller* and *greater*, consider the
injection `mkc:K -> C` which is used to create data containers of type `C`
from a key of type `K`. Let `mkc':K -> C'` be the map onto the
equivalence class `C'` where `x` is in a class `mkc'(key)` if
`cmp(x,key) == 0` (i.e. `x` is a later modification of a data container
originally created as `mkc(key)`.)

Then `mkc'` is an isomorphism.and there is the natural order relation on
`C'` which is extended from the order relation on `K`. So the returned
result is `min(v' of C': key <= v')` which is `mkc(key)` apart from
data container modifications.
```

## func rbTreeFindGt

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_find.nim#L112) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-ddec0b41739c.html#s-6c997485dc5b)

```nim
func rbTreeFindGt[C,K](rbt: RbTreeRef[C,K]; key: K): RbResult[C]
```

```text
Generic red-black tree function. Search for the *smallest* data container
of type `C` which is *strictly greater* than the specified argument `key`
in the red-black tree.

See comments on `rbTreeFindGe()` for a formal definition of how to apply
an order relation on `C`.
```

## func rbTreeFindLe

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_find.nim#L151) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-ddec0b41739c.html#s-b9a09521e5df)

```nim
func rbTreeFindLe[C,K](rbt: RbTreeRef[C,K]; key: K): RbResult[C]
```

```text
Generic red-black tree function. Search for the *greatest* data container
of type `C` which is *less than or equal* to the specified argument
`key` in the red-black tree.

See comments on `rbTreeFindGe()` for a formal definition of how to apply
an order relation on `C`.
```

## func rbTreeFindLt

[Source](https://github.com/status-im/nim-stew/blob/ced574326cf6bf774bc3048e90d863d420c86e32/stew/sorted_set/rbtree_find.nim#L193) · [Declaration](https://nimble.eu.org/docs/stew/0.7.0/m-ddec0b41739c.html#s-9b6c8caf4232)

```nim
func rbTreeFindLt[C,K](rbt: RbTreeRef[C,K]; key: K): RbResult[C]
```

```text
Generic red-black tree function. Search for the *greatest* data container
of type `C` which is *strictly less* than the specified argument `key` in
the red-black tree.

See comments on `rbTreeFindGe()` for a formal definition of how to apply
an order relation on `C`.
```
