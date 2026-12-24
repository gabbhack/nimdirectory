# jester 0.5.0 API

Reference: [jester](https://nimble.eu.org/docs/jester/0.5.0/) · source · 91 indexed declarations

Commit: a21b36a02b7745d6cdcda32d4ab3fba328cda17a · Compiler: unknown · Coverage: 44%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/jester/request.nim(6, 10) Error: cannot open file: httpbeast
```

## Declared requirements

```text
nim >= 1.0.0
https://github.com/timotheecour/asynctools#pr_fix_compilation
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [jester](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.md): 54 declarations
- [jester/patterns](https://nimble.eu.org/docs/jester/0.5.0/m-c394dd77d0f9.md): 5 declarations
- [jester/private/errorpages](https://nimble.eu.org/docs/jester/0.5.0/m-1e49f6313d14.md): 2 declarations
- [jester/private/utils](https://nimble.eu.org/docs/jester/0.5.0/m-72a3fa68144a.md): 10 declarations
- [jester/request](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.md): 20 declarations

## API diff

0.5.0 → devel: 11 added, 0 removed, 2 changed. [0.5.0](https://nimble.eu.org/docs/jester/0.5.0/index.md) → [devel](https://nimble.eu.org/docs/jester/devel/index.md)

```diff
- requires https://github.com/timotheecour/asynctools#pr_fix_compilation
+ requires regex >= 0.21.0
+ requires httpbeast >= 0.4.0
- jester.nim: proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
+ jester.nim: proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, maxBody = 8388608, numThreads = 0, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
- jester/private/utils.nim: type Settings = ref object
  staticDir*: string
  appName*: string
  mimes*: MimeDb
  port*: Port
  bindAddr*: string
  reusePort*: bool
  futureErrorHandler*: proc (fut: Future[void]) {.closure, gcsafe.}
+ jester/private/utils.nim: type Settings = ref object
  staticDir*: string
  appName*: string
  mimes*: MimeDb
  port*: Port
  bindAddr*: string
  reusePort*: bool
  maxBody*: int
  futureErrorHandler*: proc (fut: Future[void]) {.closure, gcsafe.}
  numThreads*: int
+ jester.nim: type MatchPair = tuple
+ jester.nim: type MatchPairSync = tuple
+ jester.nim: type ResponseHeaders = Option[RawHeaders]
+ jester.nim: proc initJester( pair: MatchPair, settings: Settings = newSettings()
+ jester.nim: proc initJester( pair: MatchPairSync, settings: Settings = newSettings()
+ jester.nim: template setHeader(headers: var ResponseHeaders, key, value: string): typed
+ jester.nim: template responseHeaders(): var ResponseHeaders
+ jester.nim: template setCookie(headersOpt: var ResponseHeaders, name, value: string, expires="", sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
+ jester/request.nim: const MaxSubpatterns = 20
+ jester/request.nim: proc query(req: Request): string
+ jester/request.nim: proc findRe(s: string, pattern: Regex2, matches: var array[MaxSubpatterns, string]): int
```
