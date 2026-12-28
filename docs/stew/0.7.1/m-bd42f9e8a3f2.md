# stew/sorted\_set/rbtree\_rotate — stew 0.7.1

[Version index](https://nimble.eu.org/docs/stew/0.7.1/index.md) · [Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/sorted_set/rbtree_rotate.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func rbTreeRotateSingle

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/sorted_set/rbtree_rotate.nim#L16) · [Declaration](https://nimble.eu.org/docs/stew/0.7.1/m-bd42f9e8a3f2.html#s-83b1f0676c93)

```nim
func rbTreeRotateSingle[C](node: RbNodeRef[C]; dir: RbDir): RbNodeRef[C]
```

```text
Perform a single red-black tree rotation in the specified direction.
This function assumes that all nodes are valid for a rotation.

Params:
  :node: The root node to rotate around
  :dir:  The direction to rotate (left or right)

Returns:
  The new root after rotation
```

## func rbTreeRotateDouble

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/sorted_set/rbtree_rotate.nim#L37) · [Declaration](https://nimble.eu.org/docs/stew/0.7.1/m-bd42f9e8a3f2.html#s-fa6a89ee0799)

```nim
func rbTreeRotateDouble[C](node: RbNodeRef[C]; dir:  RbDir): RbNodeRef[C]
```

```text
Perform a double red-black rotation in the specified direction.
This function assumes that all nodes are valid for a rotation.

Params:
 :node: The root node to rotate around
 :dir:  The direction to rotate (0 = left, 1 = right)

Returns:
 The new root after rotation.
```
