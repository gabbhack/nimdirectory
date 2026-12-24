# yaml 2.3.0 API

Reference: [yaml](https://nimble.eu.org/docs/yaml/2.3.0/) · source · 431 indexed declarations

Commit: 204e95cd521eaaed8535d36742023d65938244a0 · Compiler: unknown · Coverage: 28%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
Error: unhandled exception: index out of bounds, the container is empty [IndexDefect]
```

## Declared requirements

```text
nim >= 2.0.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile passed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile passed, tests not run

## Modules

- [bench/commonBench](https://nimble.eu.org/docs/yaml/2.3.0/m-241fc4a33d5a.md): 1 declarations
- [bench/lib/libyaml](https://nimble.eu.org/docs/yaml/2.3.0/m-1d395c45d351.md): 145 declarations
- [bench/nimlets\_yaml](https://nimble.eu.org/docs/yaml/2.3.0/m-2b1168dcfa4e.md): 29 declarations
- [yaml/annotations](https://nimble.eu.org/docs/yaml/2.3.0/m-2f526b4147d7.md): 6 declarations
- [yaml/data](https://nimble.eu.org/docs/yaml/2.3.0/m-1e7a2ae94675.md): 56 declarations
- [yaml/dom](https://nimble.eu.org/docs/yaml/2.3.0/m-cc5f7c33bc9e.md): 22 declarations
- [yaml/dumping](https://nimble.eu.org/docs/yaml/2.3.0/m-f5a8499fa399.md): 16 declarations
- [yaml/hints](https://nimble.eu.org/docs/yaml/2.3.0/m-bbb51fd93f3a.md): 2 declarations
- [yaml/loading](https://nimble.eu.org/docs/yaml/2.3.0/m-7c44b9acd942.md): 3 declarations
- [yaml/native](https://nimble.eu.org/docs/yaml/2.3.0/m-623271ee043f.md): 80 declarations
- [yaml/parser](https://nimble.eu.org/docs/yaml/2.3.0/m-281b9ddabce2.md): 8 declarations
- [yaml/presenter](https://nimble.eu.org/docs/yaml/2.3.0/m-4d0761f2bc83.md): 12 declarations
- [yaml/private/escaping](https://nimble.eu.org/docs/yaml/2.3.0/m-7ac2eace9698.md): 1 declarations
- [yaml/private/internal](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.md): 9 declarations
- [yaml/private/lex](https://nimble.eu.org/docs/yaml/2.3.0/m-f18bb1e34a42.md): 17 declarations
- [yaml/stream](https://nimble.eu.org/docs/yaml/2.3.0/m-c8099c8b5439.md): 12 declarations
- [yaml/style](https://nimble.eu.org/docs/yaml/2.3.0/m-450dc816d55e.md): 4 declarations
- [yaml/taglib](https://nimble.eu.org/docs/yaml/2.3.0/m-06687afdb498.md): 6 declarations
- [yaml/tojson](https://nimble.eu.org/docs/yaml/2.3.0/m-b59897212187.md): 2 declarations

## API diff

2.2.1 → 2.3.0: 1 added, 0 removed, 4 changed. [2.2.1](https://nimble.eu.org/docs/yaml/2.2.1/index.md) → [2.3.0](https://nimble.eu.org/docs/yaml/2.3.0/index.md)

```diff
- yaml/native.nim: type ConstructionContext = object
  input*: YamlStream
  refs*: Table[Anchor, tuple[tag: Tag, p: pointer]]
+ yaml/native.nim: type ConstructionContext = object
  input*: YamlStream
  refs*: Table[Anchor, tuple[tag: Tag, p: RefPtr]]
- yaml/parser.nim: proc init(p: var YamlParser, issueWarnings: bool = false)
+ yaml/parser.nim: proc init(p: var YamlParser, issueWarnings: bool = false, maxDepth: Natural = defaultMaxDepth)
- yaml/parser.nim: proc initYamlParser(issueWarnings: bool = false): YamlParser
+ yaml/parser.nim: proc initYamlParser(issueWarnings: bool = false, maxDepth: Natural = defaultMaxDepth): YamlParser
- yaml/private/internal.nim: proc process(context: var AnchorContext, target: var Properties, refs: Table[pointer, tuple[a: Anchor, referenced: bool]])
+ yaml/private/internal.nim: proc process(context: var AnchorContext, target: var Properties, refs: RefTable[tuple[a: Anchor, referenced: bool]])
+ yaml/parser.nim: const defaultMaxDepth = 1024
```
