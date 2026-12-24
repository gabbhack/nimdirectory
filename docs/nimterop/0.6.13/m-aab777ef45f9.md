# nimterop/toastlib/comphelp — nimterop 0.6.13

[Version index](https://nimble.eu.org/docs/nimterop/0.6.13/index.md) · [Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc handleError

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-c5e69b7911ad)

```nim
proc handleError(conf: ConfigRef, info: TLineInfo, msg: TMsgKind, arg: string)
```

## proc parseString

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-2d1322883484)

```nim
proc parseString(gState: State, str: string): PNode
```

## proc printTree

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-8891cd385896)

```nim
proc printTree(gState: State, pnode: PNode, offset = ""): string
```

## proc printDebug

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L51) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-f35e658ec632)

```nim
proc printDebug(gState: State, pnode: PNode)
```

## proc getDefaultLineInfo

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L56) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-236954f75946)

```nim
proc getDefaultLineInfo(gState: State): TLineInfo
```

## proc getLineInfo

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L59) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-53efb829f51a)

```nim
proc getLineInfo(gState: State, node: TSNode): TLineInfo
```

## proc getIdent

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L66) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-1365ce03b663)

```nim
proc getIdent(gState: State, name: string, info: TLineInfo, exported = true): PNode
```

## proc getIdent

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L80) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-9feffe6e480c)

```nim
proc getIdent(gState: State, name: string): PNode
```

## proc getIdentName

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L83) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-783ed4bfa83c)

```nim
proc getIdentName(node: PNode): string
```

## proc getNameInfo

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L91) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-c5fc19f297a2)

```nim
proc getNameInfo(gState: State, node: TSNode, kind: NimSymKind, parent = ""):
```

## proc getPtrType

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L101) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-4bdb63941ac0)

```nim
proc getPtrType(str: string): string
```

## proc newPtrTree

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/toastlib/comphelp.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-aab777ef45f9.html#s-99a3d7ec5a88)

```nim
proc newPtrTree(gState: State, count: int, typ: PNode): PNode
```
