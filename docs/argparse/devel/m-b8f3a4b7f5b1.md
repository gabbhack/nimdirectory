# argparse/macrohelp — argparse devel

[Version index](https://nimble.eu.org/docs/argparse/devel/index.md) · [Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

## type UnfinishedObjectTypeDef

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L7) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-40b3571cbde2)

```nim
UnfinishedObjectTypeDef = object
  root*: NimNode
  insertion*: NimNode
```

## type UnfinishedCase

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L11) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-c8e8b885afef)

```nim
UnfinishedCase = object
  root*: NimNode
  cases*: seq[NimNode]
  elsebody*: NimNode
```

## const ident

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L24) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-3307cb83a4ba)

```nim
ident = newIdentNode
```

## const newIdentNode

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L25) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-059132dcded6)

```nim
newIdentNode = newIdentNode
```

## proc replaceNodes

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L27) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-28f342ac6133)

```nim
proc replaceNodes(ast: NimNode): NimNode {.raises: [], tags: [], forbids: [].}
```

```text
Replace NimIdent and NimSym by a fresh ident node
Use with the results of `quote do: ...` to get ASTs without symbol resolution having been done already.
```

## proc parentOf

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L54) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-a89921ae3cf3)

```nim
proc parentOf(node: NimNode; name: string): InsertionPoint {.raises: [],
    tags: [], forbids: [].}
```

```text
Recursively search for an ident node of the given name and return the parent of that node.
```

## proc parentOf

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L67) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-84cd9ef3c4a2)

```nim
proc parentOf(node: NimNode; child: NimNode): InsertionPoint {.raises: [],
    tags: [], forbids: [].}
```

```text
Recursively search for an ident node of the given name and return the parent of that node.
```

## proc getInsertionPoint

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L80) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-0fdd44a2cf7a)

```nim
proc getInsertionPoint(node: var NimNode; name: string): InsertionPoint {.
    raises: [], tags: [], forbids: [].}
```

```text
Return a node pair that you can replace with something else
```

## proc clear

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L84) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-fd3f5669d849)

```nim
proc clear(point: InsertionPoint): int {.raises: [], tags: [], forbids: [].}
```

## proc replace

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L93) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-16f0ce8026b7)

```nim
proc replace(point: InsertionPoint; newnode: NimNode) {.raises: [], tags: [],
    forbids: [].}
```

```text
Replace the child
```

## proc newObjectTypeDef

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L98) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-919a229f8dff)

```nim
proc newObjectTypeDef(name: string; isref: bool = false): UnfinishedObjectTypeDef {.
    compileTime, raises: [], tags: [], forbids: [].}
```

```text
Creates: root -> type {name} = object insertion ->    ...
```

## proc addObjectField

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L122) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-02132fb896b2)

```nim
proc addObjectField(objtypedef: UnfinishedObjectTypeDef; name: string;
                    kind: NimNode) {.compileTime, raises: [], tags: [],
                                     forbids: [].}
```

```text
Adds a field to an object definition created by newObjectTypeDef
```

## proc addObjectField

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L133) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-31b56a1a5c99)

```nim
proc addObjectField(objtypedef: UnfinishedObjectTypeDef; name: string;
                    kind: string; isref: bool = false) {.compileTime,
    raises: [], tags: [], forbids: [].}
```

```text
Adds a field to an object definition created by newObjectTypeDef
```

## proc newCaseStatement

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L143) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-975fd80e050f)

```nim
proc newCaseStatement(key: NimNode): ref UnfinishedCase {.raises: [], tags: [],
    forbids: [].}
```

```text
Create a new, unfinished case statement.  Call `finalize` to finish it.
case(`key`)
```

## proc newCaseStatement

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L150) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-88f9cba509a0)

```nim
proc newCaseStatement(key: string): ref UnfinishedCase {.raises: [], tags: [],
    forbids: [].}
```

## proc add

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L153) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-bf5c264b7bd0)

```nim
proc add(n: ref UnfinishedCase; opt: seq[NimNode]; body: NimNode) {.raises: [],
    tags: [], forbids: [].}
```

```text
Adds a branch to an UnfinishedCase
Usage: var c = newCaseStatement("foo") c.add(@newLit("apple"), newLit("banana"), quote do: echo "apple or banana" )
```

## proc add

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L167) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-c434fa13be05)

```nim
proc add(n: ref UnfinishedCase; opt: NimNode; body: NimNode) {.raises: [],
    tags: [], forbids: [].}
```

```text
Adds a branch to an UnfinishedCase
```

## proc add

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L171) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-5aeffe763977)

```nim
proc add(n: ref UnfinishedCase; opt: string; body: NimNode) {.raises: [],
    tags: [], forbids: [].}
```

```text
Adds a branch to an UnfinishedCase
c.add("foo", quote do: echo "value was foo" )
```

## proc add

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L179) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-370a60873339)

```nim
proc add(n: ref UnfinishedCase; opts: seq[string]; body: NimNode) {.raises: [],
    tags: [], forbids: [].}
```

```text
Adds a branch to an UnfinishedCase
c.add(@"foo", "foo-also", quote do: echo "value was foo" )
```

## proc add

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L187) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-fadbdf42618a)

```nim
proc add(n: ref UnfinishedCase; opt: int; body: NimNode) {.raises: [], tags: [],
    forbids: [].}
```

```text
Adds an integer branch to an UnfinishedCase
```

## proc hasElse

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L191) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-24b95e2fc38f)

```nim
proc hasElse(n: ref UnfinishedCase): bool {.raises: [], tags: [], forbids: [].}
```

## proc addElse

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L194) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-cd91a91a318b)

```nim
proc addElse(n: ref UnfinishedCase; body: NimNode) {.raises: [], tags: [],
    forbids: [].}
```

```text
Add an else: to an UnfinishedCase
```

## proc isValid

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L198) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-031ef5cd1792)

```nim
proc isValid(n: ref UnfinishedCase): bool {.raises: [], tags: [], forbids: [].}
```

## proc finalize

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L201) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-ed5ba2f85b21)

```nim
proc finalize(n: ref UnfinishedCase): NimNode {.raises: [], tags: [],
    forbids: [].}
```

## proc newIfStatement

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L215) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-80dfa8515692)

```nim
proc newIfStatement(): ref UnfinishedIf {.raises: [], tags: [], forbids: [].}
```

```text
Create an unfinished if statement.
```

## proc add

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L220) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-d9f39aab6e72)

```nim
proc add(n: ref UnfinishedIf; cond: NimNode; body: NimNode) {.raises: [],
    tags: [], forbids: [].}
```

```text
Add a branch to an if statement
var f = newIfStatement() f.add()
```

## proc addElse

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L230) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-3b9616274b1d)

```nim
proc addElse(n: ref UnfinishedIf; body: NimNode) {.raises: [], tags: [],
    forbids: [].}
```

```text
Add an else: to an UnfinishedIf
```

## proc isValid

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L234) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-96150b955b41)

```nim
proc isValid(n: ref UnfinishedIf): bool {.raises: [], tags: [], forbids: [].}
```

## proc finalize

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L237) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-aebbc905a6ef)

```nim
proc finalize(n: ref UnfinishedIf): NimNode {.raises: [], tags: [], forbids: [].}
```

```text
Finish an If statement
```

## proc nimRepr

[Source](https://github.com/iffy/nim-argparse/blob/8485f8cb9d86de9bfa2406ebf3b06691f8066c35/src/argparse/macrohelp.nim#L246) · [Declaration](https://nimble.eu.org/docs/argparse/devel/m-b8f3a4b7f5b1.html#s-a14198a0727f)

```nim
proc nimRepr(n: NimNode): string {.raises: [], tags: [], forbids: [].}
```
