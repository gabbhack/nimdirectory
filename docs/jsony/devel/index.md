# jsony devel API

Reference: [jsony](https://nimble.eu.org/docs/jsony/devel/) · source · 79 indexed declarations

Commit: ce1ea84458c721947bd8e86ec065eeefab2656f1 · Compiler: unknown · Coverage: 29%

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

- [jsony](https://nimble.eu.org/docs/jsony/devel/m-2176d8258529.md): 73 declarations
- [jsony/objvar](https://nimble.eu.org/docs/jsony/devel/m-3510a7034f68.md): 6 declarations

## API diff

1.1.6 → devel: 1 added, 0 removed, 0 changed. [1.1.6](https://nimble.eu.org/docs/jsony/1.1.6/index.md) → [devel](https://nimble.eu.org/docs/jsony/devel/index.md)

```diff
+ src/jsony.nim: proc parseHook[T](s: string, i: var int, v: var Option[T])
```
