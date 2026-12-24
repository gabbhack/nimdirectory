# jsony 1.1.5 API

Reference: [jsony](https://nimble.eu.org/docs/jsony/1.1.5/) · source · 78 indexed declarations

Commit: ea811bec7fa50f5abd3088ba94cda74285e93f18 · Compiler: unknown · Coverage: 29%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
Error: unhandled exception: index out of bounds, the container is empty [IndexDefect]
```

## Declared requirements

```text
nim >= 1.4.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile passed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile passed, tests not run

## Modules

- [jsony](https://nimble.eu.org/docs/jsony/1.1.5/m-2176d8258529.md): 72 declarations
- [jsony/objvar](https://nimble.eu.org/docs/jsony/1.1.5/m-3510a7034f68.md): 6 declarations

## API diff

1.1.5 → devel: 1 added, 0 removed, 2 changed. [1.1.5](https://nimble.eu.org/docs/jsony/1.1.5/index.md) → [devel](https://nimble.eu.org/docs/jsony/devel/index.md)

```diff
- src/jsony.nim: proc parseHook[T](s: string, i: var int, v: var SomeTable[string, T])
+ src/jsony.nim: proc parseHook[K: string | enum, V](s: string, i: var int, v: var SomeTable[K, V])
- src/jsony.nim: proc parseHook[T](s: string, i: var int, v: var SomeTable[string, T])
+ src/jsony.nim: proc parseHook[T](s: string, i: var int, v: var Option[T])
+ src/jsony.nim: proc parseHook[K: string | enum, V](s: string, i: var int, v: var SomeTable[K, V])
```
