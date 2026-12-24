# jester devel API

Reference: [jester](https://nimble.eu.org/docs/jester/devel/) · source · 102 indexed declarations

Commit: 00f6536a27b8f308c2e1025f3792396a4d703711 · Compiler: unknown · Coverage: 43%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/jester.nim(3, 22) Error: cannot open file: regex
```

## Declared requirements

```text
nim >= 1.0.0
regex >= 0.21.0
httpbeast >= 0.4.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [jester](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.md): 62 declarations
- [jester/patterns](https://nimble.eu.org/docs/jester/devel/m-c394dd77d0f9.md): 5 declarations
- [jester/private/errorpages](https://nimble.eu.org/docs/jester/devel/m-1e49f6313d14.md): 2 declarations
- [jester/private/utils](https://nimble.eu.org/docs/jester/devel/m-72a3fa68144a.md): 10 declarations
- [jester/request](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.md): 23 declarations

## API diff

0.6.0 → devel: 2 added, 0 removed, 1 changed. [0.6.0](https://nimble.eu.org/docs/jester/0.6.0/index.md) → [devel](https://nimble.eu.org/docs/jester/devel/index.md)

```diff
+ requires regex >= 0.21.0
+ requires httpbeast >= 0.4.0
- jester.nim: proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, maxBody = 8388608, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
+ jester.nim: proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, maxBody = 8388608, numThreads = 0, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
+ jester/request.nim: const MaxSubpatterns = 20
+ jester/request.nim: proc findRe(s: string, pattern: Regex2, matches: var array[MaxSubpatterns, string]): int
```
