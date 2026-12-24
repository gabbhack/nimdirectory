# stew/sorted\_set/rbtree\_flush — stew devel

[Version index](https://nimble.eu.org/docs/stew/devel/index.md) · [Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_flush.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type RbTreeFlushDel

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_flush.nim#L15) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-2dad4c32f8b2.html#s-3185aebc9580)

```nim
type RbTreeFlushDel[C] = proc(c: var C) {.gcsafe.}
```

## proc rbTreeFlush

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_flush.nim#L32) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-2dad4c32f8b2.html#s-606285586ebb)

```nim
proc rbTreeFlush[C,K](rbt: RbTreeRef[C,K]; clup: RbTreeFlushDel[C] = nil): bool
```
