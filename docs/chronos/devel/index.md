# chronos devel API

Reference: [chronos](https://nimble.eu.org/docs/chronos/devel/) · source · 1299 indexed declarations

Commit: 931be224d3904f44b7e2d762040831b8cccb8bfd · Compiler: unknown · Coverage: 36%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/chronos/internal/asyncengine.nim(19, 8) Error: cannot open file: results
```

## Declared requirements

```text
nim >= 1.6.16
bearssl >= 0.2.14
httputils >= 0.5.1
results >= 0.5.0
stew >= 0.5.0
unittest2 >= 0.2.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [chronos/apps/http/httpagent](https://nimble.eu.org/docs/chronos/devel/m-02251cea10fe.md): 6 declarations
- [chronos/apps/http/httpbodyrw](https://nimble.eu.org/docs/chronos/devel/m-ebcf812d27b1.md): 10 declarations
- [chronos/apps/http/httpclient](https://nimble.eu.org/docs/chronos/devel/m-3a79eddc35c0.md): 70 declarations
- [chronos/apps/http/httpcommon](https://nimble.eu.org/docs/chronos/devel/m-d7aeed48a178.md): 93 declarations
- [chronos/apps/http/httpdebug](https://nimble.eu.org/docs/chronos/devel/m-16dd5a9ce265.md): 10 declarations
- [chronos/apps/http/httpserver](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.md): 106 declarations
- [chronos/apps/http/httptable](https://nimble.eu.org/docs/chronos/devel/m-5075e15513f4.md): 26 declarations
- [chronos/apps/http/multipart](https://nimble.eu.org/docs/chronos/devel/m-fe4ec816fb8f.md): 41 declarations
- [chronos/apps/http/shttpserver](https://nimble.eu.org/docs/chronos/devel/m-63ba9fe05860.md): 6 declarations
- [chronos/asyncproc](https://nimble.eu.org/docs/chronos/devel/m-847fbf696c95.md): 38 declarations
- [chronos/asyncsync](https://nimble.eu.org/docs/chronos/devel/m-af94687360dc.md): 65 declarations
- [chronos/bipbuffer](https://nimble.eu.org/docs/chronos/devel/m-e15c838ee270.md): 12 declarations
- [chronos/config](https://nimble.eu.org/docs/chronos/devel/m-71b20999432b.md): 16 declarations
- [chronos/debugutils](https://nimble.eu.org/docs/chronos/devel/m-174c56f20185.md): 6 declarations
- [chronos/effects](https://nimble.eu.org/docs/chronos/devel/m-a27316625ea3.md): 1 declarations
- [chronos/futures](https://nimble.eu.org/docs/chronos/devel/m-eee8cf24fd60.md): 28 declarations
- [chronos/handles](https://nimble.eu.org/docs/chronos/devel/m-1ea2b562d64a.md): 26 declarations
- [chronos/internal/asyncengine](https://nimble.eu.org/docs/chronos/devel/m-5b9856c644d2.md): 36 declarations
- [chronos/internal/asyncfutures](https://nimble.eu.org/docs/chronos/devel/m-b77bb89da139.md): 82 declarations
- [chronos/internal/asyncmacro](https://nimble.eu.org/docs/chronos/devel/m-1af719fabdd9.md): 5 declarations
- [chronos/internal/errors](https://nimble.eu.org/docs/chronos/devel/m-f4912a68b356.md): 3 declarations
- [chronos/internal/mpsc](https://nimble.eu.org/docs/chronos/devel/m-ed9975599a51.md): 5 declarations
- [chronos/internal/raisesfutures](https://nimble.eu.org/docs/chronos/devel/m-7efceefd67a4.md): 14 declarations
- [chronos/ioselects/ioselectors\_epoll](https://nimble.eu.org/docs/chronos/devel/m-1d410bce3951.md): 36 declarations
- [chronos/ioselects/ioselectors\_kqueue](https://nimble.eu.org/docs/chronos/devel/m-5d5ae811916d.md): 37 declarations
- [chronos/ioselects/ioselectors\_poll](https://nimble.eu.org/docs/chronos/devel/m-159a3269a133.md): 32 declarations
- [chronos/osdefs](https://nimble.eu.org/docs/chronos/devel/m-d60344a62964.md): 1 declarations
- [chronos/osutils](https://nimble.eu.org/docs/chronos/devel/m-77fa5dcf82be.md): 2 declarations
- [chronos/ratelimit](https://nimble.eu.org/docs/chronos/devel/m-36bb3919a744.md): 8 declarations
- [chronos/srcloc](https://nimble.eu.org/docs/chronos/devel/m-876385910aa9.md): 3 declarations
- [chronos/streams/asyncstream](https://nimble.eu.org/docs/chronos/devel/m-e3580934a92d.md): 97 declarations
- [chronos/streams/boundstream](https://nimble.eu.org/docs/chronos/devel/m-2214a0ac86ec.md): 25 declarations
- [chronos/streams/chunkstream](https://nimble.eu.org/docs/chronos/devel/m-2a604231f481.md): 14 declarations
- [chronos/streams/tlsstream](https://nimble.eu.org/docs/chronos/devel/m-967b69ab991f.md): 30 declarations
- [chronos/take](https://nimble.eu.org/docs/chronos/devel/m-316ec701615a.md): 1 declarations
- [chronos/threadsync](https://nimble.eu.org/docs/chronos/devel/m-cece7c9229ea.md): 7 declarations
- [chronos/timer](https://nimble.eu.org/docs/chronos/devel/m-5f864258c3d9.md): 72 declarations
- [chronos/transports/common](https://nimble.eu.org/docs/chronos/devel/m-4c9990e6b5a8.md): 62 declarations
- [chronos/transports/datagram](https://nimble.eu.org/docs/chronos/devel/m-137db3be35f9.md): 33 declarations
- [chronos/transports/ipnet](https://nimble.eu.org/docs/chronos/devel/m-2e3fd49bf3dd.md): 54 declarations
- [chronos/transports/osnet](https://nimble.eu.org/docs/chronos/devel/m-62ceb0c3af67.md): 14 declarations
- [chronos/transports/stream](https://nimble.eu.org/docs/chronos/devel/m-2c0078b188b3.md): 61 declarations
- [chronos/unittest2/asynctests](https://nimble.eu.org/docs/chronos/devel/m-8c245f718408.md): 5 declarations

## API diff

4.6.0 → devel: 2 added, 0 removed, 1 changed. [4.6.0](https://nimble.eu.org/docs/chronos/4.6.0/index.md) → [devel](https://nimble.eu.org/docs/chronos/devel/index.md)

```diff
- chronos/apps/http/httpcommon.nim: iterator queryParams(query: string, flags: set[QueryParamsFlag] = {}): KeyValueTuple
+ chronos/apps/http/httpcommon.nim: iterator queryParams( query: string, flags: set[QueryParamsFlag] = {}
+ chronos/apps/http/httpcommon.nim: iterator queryParamLists( query: string, flags: set[QueryParamsFlag] = {}
+ chronos/apps/http/httptable.nim: proc add(ht: var HttpTables, key: string, values: chronosSink seq[string])
```
