# httpbeast devel API

Reference: [httpbeast](https://nimble.eu.org/docs/httpbeast/devel/) · source · 23 indexed declarations

Commit: 75008aaba497479df4023d52880086deae6385e3 · Compiler: unknown · Coverage: 70%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/httpbeast.nim(47, 14) Error: ambiguous identifier: 'SocketHandle' -- use one of the following:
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

- [httpbeast](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.md): 18 declarations
- [httpbeast/parser](https://nimble.eu.org/docs/httpbeast/devel/m-9024e969fd31.md): 5 declarations

## API diff

0.4.1 → devel: 1 added, 0 removed, 1 changed. [0.4.1](https://nimble.eu.org/docs/httpbeast/0.4.1/index.md) → [devel](https://nimble.eu.org/docs/httpbeast/devel/index.md)

```diff
- src/httpbeast.nim: proc initSettings(port: Port = Port(8080), bindAddr: string = "", numThreads: int = 0, domain = Domain.AF_INET, reusePort = true, listenBacklog = SOMAXCONN): Settings
+ src/httpbeast.nim: proc initSettings(port: Port = Port(8080), bindAddr: string = "", numThreads: int = 0, startup: Startup = doNothing(), domain = Domain.AF_INET, reusePort = true, listenBacklog = SOMAXCONN): Settings
+ src/httpbeast.nim: proc id(req: Request): uint
```
