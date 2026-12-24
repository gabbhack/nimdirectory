# illwill devel API

Reference: [illwill](https://nimble.eu.org/docs/illwill/devel/) · full · 59 indexed declarations

Commit: db080b4e2432868e188efb4fb72c1ee6c6c28428 · Compiler: 2.4.4 · Coverage: 92%

## Declared requirements

```text
nim >= 1.6.10
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [illwill](https://nimble.eu.org/docs/illwill/devel/m-f8794ea39d96.md): 59 declarations

## API diff

0.4.1 → devel: 0 added, 0 removed, 2 changed. [0.4.1](https://nimble.eu.org/docs/illwill/0.4.1/index.md) → [devel](https://nimble.eu.org/docs/illwill/devel/index.md)

```diff
- illwill.nim: proc getKey(): Key {.raises: [IllwillError], tags: [], forbids: [].}
+ illwill.nim: proc getKey(): Key {.raises: [IllwillError, ValueError], tags: [], forbids: [].}
- illwill.nim: proc getKeyWithTimeout(ms = 1000): Key {.raises: [IllwillError], tags: [],
    forbids: [].}
+ illwill.nim: proc getKeyWithTimeout(ms = 1000): Key {.raises: [IllwillError, ValueError],
    tags: [], forbids: [].}
```
