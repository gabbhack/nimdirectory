# httpbeast 0.4.0 API

Reference: [httpbeast](https://nimble.eu.org/docs/httpbeast/0.4.0/) · source · 22 indexed declarations

Commit: 8b50e378a5b3374ddeeb3ce83bfb733619206edb · Compiler: unknown · Coverage: 68%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/httpbeast.nim(45, 14) Error: ambiguous identifier: 'SocketHandle' -- use one of the following:
```

## Declared requirements

```text
nim >= 0.18.0
asynctools#0e6bdc3ed5bae8c7cc9
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile passed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile passed, tests not run

## Modules

- [httpbeast](https://nimble.eu.org/docs/httpbeast/0.4.0/m-09eca2bfdf8a.md): 17 declarations
- [httpbeast/parser](https://nimble.eu.org/docs/httpbeast/0.4.0/m-9024e969fd31.md): 5 declarations

## API diff

0.4.0 → devel: 1 added, 0 removed, 2 changed. [0.4.0](https://nimble.eu.org/docs/httpbeast/0.4.0/index.md) → [devel](https://nimble.eu.org/docs/httpbeast/devel/index.md)

```diff
- src/httpbeast.nim: type Settings = object
  port*: Port
  bindAddr*: string
  domain*: Domain
+ src/httpbeast.nim: type Settings = object
  port*: Port
  bindAddr*: string
  domain*: Domain
  numThreads*: int
  loggers*: seq[Logger]
  reusePort*: bool
  listenBacklog*: cint
- src/httpbeast.nim: proc initSettings(port: Port = Port(8080), bindAddr: string = "", numThreads: int = 0, domain = Domain.AF_INET, reusePort = true, listenBacklog = SOMAXCONN): Settings
+ src/httpbeast.nim: proc initSettings(port: Port = Port(8080), bindAddr: string = "", numThreads: int = 0, startup: Startup = doNothing(), domain = Domain.AF_INET, reusePort = true, listenBacklog = SOMAXCONN): Settings
+ src/httpbeast.nim: proc id(req: Request): uint
```
