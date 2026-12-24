# yaml/dom — yaml devel

[Version index](https://nimble.eu.org/docs/yaml/devel/index.md) · [Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type YamlNodeKind

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L32) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-a91662afc315)

```nim
type YamlNodeKind = enum
```

## type YamlNode

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L35) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-3e296d4574fa)

```nim
type YamlNode = ref YamlNodeObj
```

```text
Represents a node in a YAML document
```

## type YamlNodeObj

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L38) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-cf47ce2c3f4d)

```nim
type YamlNodeObj = object
  tag*: Tag
  startPos*, endPos*: Mark
  kind*: YamlNodeKind
  content*: string
  scalarStyle*: ScalarStyle
  elems*: seq[YamlNode]
  seqStyle*: CollectionStyle
  fields*: TableRef[YamlNode, YamlNode]
  mapStyle*: CollectionStyle
```

## proc hash

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L53) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-930bcb79f7f5)

```nim
proc hash(o: YamlNode): Hash
```

## proc ==

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L122) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-2fc482c0aac8)

```nim
proc `==`(x, y: YamlNode): bool
```

## proc $

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L126) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-bcee8769a10f)

```nim
proc `$`(n: YamlNode): string
```

## proc newYamlNode

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L147) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-ec81490cffe5)

```nim
proc newYamlNode( content : string, tag     : Tag         = yTagQuestionMark, style   : ScalarStyle = ssAny, startPos: Mark        = Mark(), endPos  : Mark        = Mark(), ): YamlNode
```

## proc newYamlNode

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L157) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-509484c6a5e2)

```nim
proc newYamlNode( elems   : openarray[YamlNode], tag     : Tag  = yTagQuestionMark, style   : CollectionStyle = csAny, startPos: Mark = Mark(), endPos  : Mark = Mark(), ): YamlNode
```

## proc newYamlNode

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L167) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-14471f216dbf)

```nim
proc newYamlNode( fields  : openarray[(YamlNode, YamlNode)], tag     : Tag  = yTagQuestionMark, style   : CollectionStyle = csAny, startPos: Mark = Mark(), endPos  : Mark = Mark(), ): YamlNode
```

## proc constructChild

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L177) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-e04950306bd6)

```nim
proc constructChild( ctx   : var ConstructionContext, result: var YamlNode
```

## proc representChild

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L245) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-d89f4f8ee666)

```nim
proc representChild( ctx  : var SerializationContext, value: YamlNodeObj, ) {.raises: [YamlSerializationError].}
```

## proc \[\]

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L266) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-985d543fa17e)

```nim
proc `[]`(node: YamlNode, i: int): YamlNode
```

```text
Get the node at index *i* from a sequence. *node* must be a *ySequence*.
```

## proc \[\]=

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L271) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-560fc422b285)

```nim
proc `[]=`(node: var YamlNode, i: int, val: YamlNode)
```

```text
Set the node at index *i* of a sequence. *node* must be a *ySequence*.
```

## proc \[\]

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L276) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-2bf94a2fdcfa)

```nim
proc `[]`(node: YamlNode, key: YamlNode): YamlNode
```

```text
Get the value for a key in a mapping. *node* must be a *yMapping*.
```

## proc \[\]=

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L281) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-f15b4b71a3a9)

```nim
proc `[]=`(node: YamlNode, key: YamlNode, value: YamlNode)
```

```text
Set the value for a key in a mapping. *node* must be a *yMapping*.
```

## proc \[\]

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L285) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-b05b78ff556a)

```nim
proc `[]`(node: YamlNode, key: string): YamlNode
```

```text
Get the value for a string key in a mapping. *node* must be a *yMapping*.
This searches for a scalar key with content *key* and either no explicit
tag or the explicit tag ``!!str``.
```

## proc len

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L301) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-62ffa1c59365)

```nim
proc len(node: YamlNode): int
```

```text
If *node* is a *yMapping*, return the number of key-value pairs. If *node*
is a *ySequence*, return the number of elements. Else, return ``0``
```

## iterator items

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L309) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-197d8c33d3e3)

```nim
iterator items(node: YamlNode): YamlNode
```

```text
Iterates over all items of a sequence. *node* must be a *ySequence*.
```

## iterator mitems

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L314) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-455eb86e5e93)

```nim
iterator mitems(node: var YamlNode): YamlNode
```

```text
Iterates over all items of a sequence. *node* must be a *ySequence*.
Values can be modified.
```

## iterator pairs

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L320) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-6f5793bba4db)

```nim
iterator pairs(node: YamlNode): tuple[key, value: YamlNode]
```

```text
Iterates over all key-value pairs of a mapping. *node* must be a
*yMapping*.
```

## iterator mpairs

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L326) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-00c1e21ee1e9)

```nim
iterator mpairs(node: var YamlNode):
```

## proc loadFlattened

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/dom.nim#L333) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-cc5f7c33bc9e.html#s-eb96c1279f57)

```nim
proc loadFlattened[K]( input : Stream | string, target: var K, ) {.raises: [
```
