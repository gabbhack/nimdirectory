# stew/sorted\_set/rbtree\_walk — stew devel

[Version index](https://nimble.eu.org/docs/stew/devel/index.md) · [Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func newRbWalk

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L113) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-6888ea6f7dfe)

```nim
func newRbWalk[C,K](rbt: RbTreeRef[C,K]): RbWalkRef[C,K]
```

```text
Generic red-black tree function, creates a new traversal descriptor on the
argument red-black tree `rbt`.

:Ackn:
  `jsw_rbtnew()` from jsw_rbtree.c from captured C library
  `jsw_rbtree.zip <https://web.archive.org/web/20160428112900/http://eternallyconfuzzled.com/libs/jsw_rbtree.zip>`_.
```

## func rbWalkDestroy

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L130) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-a76b74366e00)

```nim
func rbWalkDestroy[C,K](w: RbWalkRef[C,K])
```

```text
Explicit destructor for current walk descriptor `w`. Clears the descriptor
argument `w`.

This destructor function is crucial when insert/delete tree operations
are executed while traversals are open. These insert/delete functions
modify the tree so that `rbWalkThis()`, `rbWalkPrev()`, etc. operations
will fail. All traversal descriptors must then be rewound or destroyed.
```

## func rbWalkDestroyAll

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L145) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-f68df33264d1)

```nim
func rbWalkDestroyAll[C,K](rbt: RbTreeRef[C,K])
```

```text
Apply `rbWalkDestroy()` to all registered walk descriptors.
```

## func rbWalkDestroyAll

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L154) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-6da45355077a)

```nim
func rbWalkDestroyAll[C,K](w: RbWalkRef[C,K])
```

```text
Variant of `rbWalkDestroyAll()`
```

## func rbWalkFirst

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L163) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-90229047717a)

```nim
func rbWalkFirst[C,K](w: RbWalkRef[C,K]): RbResult[C]
```

```text
Move to the beginning of the tree (*smallest* item) and return the
corresponding data container of type `C`.

When all traversals are rewound, blockers due to tree insert/delete
operations are reset.

:Ackn:
  `jsw_rbtfirst()` from jsw_rbtree.c from captured C library
  `jsw_rbtree.zip <https://web.archive.org/web/20160428112900/http://eternallyconfuzzled.com/libs/jsw_rbtree.zip>`_.
```

## func rbWalkLast

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L184) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-987f306cb714)

```nim
func rbWalkLast[C,K](w: RbWalkRef[C,K]): RbResult[C]
```

```text
Move to the end of the tree (*greatest* item) and return the corresponding
data container of type `C`.

When all traversals are rewound, blockers due to tree insert/delete
operations are reset.

:Ackn:
  `jsw_rbtlast()` from jsw_rbtree.c from captured C library
  `jsw_rbtree.zip <https://web.archive.org/web/20160428112900/http://eternallyconfuzzled.com/libs/jsw_rbtree.zip>`_.
```

## func rbWalkCurrent

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L208) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-957ba1d234ad)

```nim
func rbWalkCurrent[C,K](w: RbWalkRef[C,K]): RbResult[C]
```

```text
Retrieves the data container of type `C` for the current node. Note that
the current node becomes unavailable if it was recently deleted.
```

## func rbWalkNext

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L225) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-22a4da4ed6a2)

```nim
func rbWalkNext[C,K](w: RbWalkRef[C,K]): RbResult[C]
```

```text
Traverse to the next value in ascending order and return the corresponding
data container of type `C`. If this is the first call after `newRbWalk()`,
then `rbWalkFirst()` is called implicitly.

If there were tree insert/delete operations, blockers might be active
causing this function to fail so that a rewind is needed.

:Ackn:
  `jsw_rbtnext()` from jsw_rbtree.c from captured C library
  `jsw_rbtree.zip <https://web.archive.org/web/20160428112900/http://eternallyconfuzzled.com/libs/jsw_rbtree.zip>`_.
```

## func rbWalkPrev

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/sorted_set/rbtree_walk.nim#L256) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-bd89a4af87c0.html#s-20bf7c393fdf)

```nim
func rbWalkPrev[C,K](w: RbWalkRef[C,K]): RbResult[C]
```

```text
Traverse to the next value in descending order and return the
corresponding data container of type `C`. If this is the first call
after `newRbWalk()`, then `rbWalkLast()` is called implicitly.

If there were tree insert/delete operations, blockers might be active
causing this function to fail so that a rewind is needed.

:Ackn:
  `jsw_rbtprev()` from jsw_rbtree.c from captured C library
  `jsw_rbtree.zip <https://web.archive.org/web/20160428112900/http://eternallyconfuzzled.com/libs/jsw_rbtree.zip>`_.
```
