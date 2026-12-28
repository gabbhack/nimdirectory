# stew/sorted\_set/rbtree\_flush — stew 0.7.1

[Version index](https://nimble.eu.org/docs/stew/0.7.1/index.md) · [Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/sorted_set/rbtree_flush.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type RbTreeFlushDel

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/sorted_set/rbtree_flush.nim#L15) · [Declaration](https://nimble.eu.org/docs/stew/0.7.1/m-2dad4c32f8b2.html#s-3185aebc9580)

```nim
type RbTreeFlushDel[C] = proc(c: var C) {.gcsafe.}
```

## proc rbTreeFlush

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/sorted_set/rbtree_flush.nim#L32) · [Declaration](https://nimble.eu.org/docs/stew/0.7.1/m-2dad4c32f8b2.html#s-606285586ebb)

```nim
proc rbTreeFlush[C,K](rbt: RbTreeRef[C,K]; clup: RbTreeFlushDel[C] = nil): bool
```
