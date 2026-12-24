# bench/nimlets\_yaml — yaml devel

[Version index](https://nimble.eu.org/docs/yaml/devel/index.md) · [Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type YamlObjKind

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L12) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-cb6188ec8b39)

```nim
type YamlObjKind {.pure.} = enum
```

## type YamlObj

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L21) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-e00825a02c19)

```nim
type YamlObj = ref object
```

## type YamlDoc

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L39) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-4d29243c3c1e)

```nim
type YamlDoc = YamlObj
```

## proc objKind

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L41) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-327ecfe9ae7b)

```nim
proc objKind(obj: YamlObj): YamlObjKind
```

## proc hash

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L44) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-7d6c16ba7897)

```nim
proc hash(self: YamlObj): THash
```

## proc ==

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L66) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-d608c975d9cf)

```nim
proc `==`(a, b: YamlObj): bool
```

## proc load

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L216) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-12d9a203d161)

```nim
proc load(text: string): seq[YamlDoc]
```

```text
Parses the sequence of YAML documents in `text`

Note: while the YAML specification allows non-scalar
mapping keys, this does not.
```

## proc $

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L344) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-9da3315267e6)

```nim
proc `$`(input: seq[YamlDoc], indent: int = 2, maxWidth: int = 80): string
```

```text
Stringifies the sequence of YAML documents

`indent` - the size of the indentation
`maxWidth` - the level at which it should be
      wrapped, -1 means no wrapping
```

## proc $

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L394) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-4414c945a467)

```nim
proc `$`(val: YamlObj, maxWidth: int = 80, indent: int = 2): string
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L410) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-e318456583b1)

```nim
proc yamlize(val: YamlObj): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L413) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-effdbe235495)

```nim
proc yamlize(val: int): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L416) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-59f7bbfefb80)

```nim
proc yamlize(val: uint): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L420) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-1941819edd32)

```nim
proc yamlize(val: string): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L426) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-2d9caa57d9a1)

```nim
proc yamlize(val: bool): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L429) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-ef2b4fe1993c)

```nim
proc yamlize(val: float): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L432) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-99b316081e42)

```nim
proc yamlize[T](val: T): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L437) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-cb95b33cb113)

```nim
proc yamlize[T](val: ref T): YamlObj
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L443) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-a68c8cadaa03)

```nim
proc yamlize[I, K, V](val: array[I, tuple[k: K, v: V]]): YamlObj
```

```text
Yamizes a map literal:

    yamlize({ "foo" : "bar", "obj1" : "obj2})
```

## proc yamlize

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L452) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-d8a4281314d1)

```nim
proc yamlize[V](val: openarray[V]): YamlObj
```

## proc \[\]

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L458) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-6e09267646ea)

```nim
proc `[]`(self: YamlObj, key: int): YamlObj
```

## proc \[\]

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L467) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-03674a9a2399)

```nim
proc `[]`[T](self: YamlObj, key: T): YamlObj
```

## proc \[\]=

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L475) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-a1a11e2dcef1)

```nim
proc `[]=`[V](self: YamlObj, key: int, val: V)
```

## proc \[\]=

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L484) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-2940abf30b22)

```nim
proc `[]=`[T, V](self: YamlObj, key: T, val: V)
```

## iterator items

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L492) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-ce81a2a860fb)

```nim
iterator items(self: YamlObj): YamlObj
```

## iterator pairs

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L500) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-8063b7236d8e)

```nim
iterator pairs(self: YamlObj): tuple[idx: int, val: YamlObj]
```

## iterator pairs

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L508) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-937553438718)

```nim
iterator pairs(self: YamlObj): tuple[key, val: YamlObj]
```

## proc .

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L516) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-6c294c3cf35c)

```nim
proc `.`(self: YamlObj, key: string): YamlObj
```

## proc .=

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L519) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-b53c14d52cec)

```nim
proc `.=`[T](self: YamlObj, key: string, val: T): YamlObj
```

## proc get

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/bench/nimlets_yaml.nim#L523) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-2b1168dcfa4e.html#s-483152106f43)

```nim
proc get(self: YamlObj, T: typedesc): T
```
