# stew/sorted\_set/rbtree\_reset — stew 0.6.5

[Version index](https://nimble.eu.org/docs/stew/0.6.5/index.md) · [Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/sorted_set/rbtree_reset.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc rbTreeReset

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/sorted_set/rbtree_reset.nim#L22) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-7cf6e4fde566.html#s-353aee59f8c7)

```nim
proc rbTreeReset[C,K](rbt: RbTreeRef[C,K]; clup: RbTreeFlushDel[C] = nil)
```

```text
Destroys/clears the argumnnt red-black tree descriptor and all registered
walk descriptors by calling `rbTreeFlush()` and `rbWalkDestroy()`.

The function argument `clup` is passed on to `rbTreeFlush()`.

After return, the argument tree descriptor is reset to its initial and
empty state.
```
