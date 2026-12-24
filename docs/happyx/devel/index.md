# happyx devel API

Reference: [happyx](https://nimble.eu.org/docs/happyx/devel/) · source · 565 indexed declarations

Commit: 8c3fad71810c9240fee527863f42d294a89ce4f4 · Compiler: unknown · Coverage: 36%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/happyx/ssr/server.nim(71, 12) Error: cannot open file: checksums/md5
```

## Declared requirements

```text
nim >= 1.6.14
checksums >= 0.1.0
cligen >= 1.6.14
illwill#2fe96f5c5a6e216e84554d92090ce3d47460667a
regex#head
httpx >= 0.3.7
microasynchttpserver >= 0.11.0
httpbeast >= 0.4.2
nimja == 0.8.7
websocket >= 0.5.2
websocketx >= 0.1.2
nimcrypto >= 0.3.9
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [happyx/bindings/java\_types](https://nimble.eu.org/docs/happyx/devel/m-c1511ec3bfa7.md): 52 declarations
- [happyx/bindings/node\_types](https://nimble.eu.org/docs/happyx/devel/m-4725b6e3e951.md): 27 declarations
- [happyx/bindings/python](https://nimble.eu.org/docs/happyx/devel/m-3b9bebe985aa.md): 55 declarations
- [happyx/bindings/python\_types](https://nimble.eu.org/docs/happyx/devel/m-75e9477d8fb0.md): 28 declarations
- [happyx/cli/build\_command](https://nimble.eu.org/docs/happyx/devel/m-ec89c32d44e8.md): 1 declarations
- [happyx/cli/consts](https://nimble.eu.org/docs/happyx/devel/m-9c400ee516cb.md): 32 declarations
- [happyx/cli/create\_command](https://nimble.eu.org/docs/happyx/devel/m-f75a144dd1d5.md): 4 declarations
- [happyx/cli/dev\_command](https://nimble.eu.org/docs/happyx/devel/m-7835d1903900.md): 1 declarations
- [happyx/cli/flags\_command](https://nimble.eu.org/docs/happyx/devel/m-e4e352391247.md): 1 declarations
- [happyx/cli/help\_command](https://nimble.eu.org/docs/happyx/devel/m-b29b4098534b.md): 1 declarations
- [happyx/cli/html2tag\_command](https://nimble.eu.org/docs/happyx/devel/m-d42c25019df6.md): 1 declarations
- [happyx/cli/project\_info\_command](https://nimble.eu.org/docs/happyx/devel/m-47e024941519.md): 1 declarations
- [happyx/cli/serve\_command](https://nimble.eu.org/docs/happyx/devel/m-5bcb3f8ca0cb.md): 1 declarations
- [happyx/cli/translate\_csv\_command](https://nimble.eu.org/docs/happyx/devel/m-7edd1d91b436.md): 1 declarations
- [happyx/cli/update\_command](https://nimble.eu.org/docs/happyx/devel/m-12b3d114df9f.md): 1 declarations
- [happyx/cli/utils](https://nimble.eu.org/docs/happyx/devel/m-28e7b33430ff.md): 35 declarations
- [happyx/core/constants](https://nimble.eu.org/docs/happyx/devel/m-1a836b1555fd.md): 42 declarations
- [happyx/core/exceptions](https://nimble.eu.org/docs/happyx/devel/m-578911e6ef27.md): 14 declarations
- [happyx/core/queries](https://nimble.eu.org/docs/happyx/devel/m-717be739825d.md): 3 declarations
- [happyx/core/secure](https://nimble.eu.org/docs/happyx/devel/m-2a2dd4a90266.md): 2 declarations
- [happyx/private/macro\_utils](https://nimble.eu.org/docs/happyx/devel/m-8b9a9a6cc088.md): 27 declarations
- [happyx/private/scanutils](https://nimble.eu.org/docs/happyx/devel/m-6ec77b245856.md): 1 declarations
- [happyx/routing/decorators/base](https://nimble.eu.org/docs/happyx/devel/m-523321ca219c.md): 4 declarations
- [happyx/routing/decorators/builtin/cached](https://nimble.eu.org/docs/happyx/devel/m-f8580e01aafc.md): 3 declarations
- [happyx/routing/decorators/builtin/rate\_limit](https://nimble.eu.org/docs/happyx/devel/m-e3f7579dd462.md): 2 declarations
- [happyx/routing/mounting](https://nimble.eu.org/docs/happyx/devel/m-d2d427c956fe.md): 3 declarations
- [happyx/routing/routing](https://nimble.eu.org/docs/happyx/devel/m-c27e3206709c.md): 1 declarations
- [happyx/routing/routing/base](https://nimble.eu.org/docs/happyx/devel/m-f1e15c34d093.md): 4 declarations
- [happyx/routing/routing/scanfuncs](https://nimble.eu.org/docs/happyx/devel/m-fb95dd37c668.md): 13 declarations
- [happyx/routing/routing/types](https://nimble.eu.org/docs/happyx/devel/m-41d73c17002c.md): 5 declarations
- [happyx/spa/components](https://nimble.eu.org/docs/happyx/devel/m-f4606e52b158.md): 6 declarations
- [happyx/spa/renderer](https://nimble.eu.org/docs/happyx/devel/m-4fd54141c172.md): 12 declarations
- [happyx/spa/spa\_utils](https://nimble.eu.org/docs/happyx/devel/m-bda539698cca.md): 13 declarations
- [happyx/spa/state](https://nimble.eu.org/docs/happyx/devel/m-d67bf640ce89.md): 33 declarations
- [happyx/spa/tag](https://nimble.eu.org/docs/happyx/devel/m-63e051013832.md): 28 declarations
- [happyx/spa/translatable](https://nimble.eu.org/docs/happyx/devel/m-fa2d2aabf9a2.md): 4 declarations
- [happyx/ssr/bindings/javascript](https://nimble.eu.org/docs/happyx/devel/m-a83e28a2c5c3.md): 7 declarations
- [happyx/ssr/core](https://nimble.eu.org/docs/happyx/devel/m-c0b096e1f9af.md): 31 declarations
- [happyx/ssr/cors](https://nimble.eu.org/docs/happyx/devel/m-0b2069cb0815.md): 2 declarations
- [happyx/ssr/docs/api\_doc\_template](https://nimble.eu.org/docs/happyx/devel/m-189f5aed0399.md): 1 declarations
- [happyx/ssr/docs/autodocs](https://nimble.eu.org/docs/happyx/devel/m-9dcc28c7ab25.md): 8 declarations
- [happyx/ssr/form\_data](https://nimble.eu.org/docs/happyx/devel/m-6f285b14db74.md): 4 declarations
- [happyx/ssr/liveviews/liveviews](https://nimble.eu.org/docs/happyx/devel/m-533667be82f8.md): 5 declarations
- [happyx/ssr/liveviews/utils](https://nimble.eu.org/docs/happyx/devel/m-a19a1cd07923.md): 1 declarations
- [happyx/ssr/request\_models](https://nimble.eu.org/docs/happyx/devel/m-14b38511cc3e.md): 6 declarations
- [happyx/ssr/server](https://nimble.eu.org/docs/happyx/devel/m-e9ba4a9ada4a.md): 12 declarations
- [happyx/ssr/session](https://nimble.eu.org/docs/happyx/devel/m-8a281016e70c.md): 7 declarations
- [happyx/ssr/utils](https://nimble.eu.org/docs/happyx/devel/m-12c3ab60e09b.md): 6 declarations
- [happyx/ssr/websockets](https://nimble.eu.org/docs/happyx/devel/m-f7333cd391d8.md): 1 declarations
- [happyx/sugar/js](https://nimble.eu.org/docs/happyx/devel/m-803cf5d23317.md): 1 declarations
- [happyx/sugar/sgr](https://nimble.eu.org/docs/happyx/devel/m-f4d292ffa665.md): 5 declarations
- [happyx/sugar/style](https://nimble.eu.org/docs/happyx/devel/m-abe022df48fb.md): 2 declarations
- [happyx/sugar/use](https://nimble.eu.org/docs/happyx/devel/m-f8b938b70b08.md): 1 declarations
- [happyx/tmpl\_engine/engine](https://nimble.eu.org/docs/happyx/devel/m-4d9bfeaef9c2.md): 3 declarations

## API diff

4.7.4 → devel: 0 added, 0 removed, 7 changed. [4.7.4](https://nimble.eu.org/docs/happyx/4.7.4/index.md) → [devel](https://nimble.eu.org/docs/happyx/devel/index.md)

```diff
- src/happyx/bindings/java_types.nim: proc hasHttpMethod(self: Route, httpMethod: string | seq[string] | openarray[string]): bool
+ src/happyx/bindings/java_types.nim: proc hasHttpMethod(self: Route, httpMethod: string | seq[string] | openArray[string]): bool
- src/happyx/bindings/java_types.nim: proc newHandlerParams(args: openarray[string], annotations: JsonNode): seq[HandlerParam]
+ src/happyx/bindings/java_types.nim: proc newHandlerParams(args: openArray[string], annotations: JsonNode): seq[HandlerParam]
- src/happyx/bindings/node_types.nim: proc hasHttpMethod(self: Route, httpMethod: string | seq[string] | openarray[string]): bool
+ src/happyx/bindings/node_types.nim: proc hasHttpMethod(self: Route, httpMethod: string | seq[string] | openArray[string]): bool
- src/happyx/bindings/node_types.nim: proc newHandlerParams(args: openarray[string], annotations: JsonNode): seq[HandlerParam]
+ src/happyx/bindings/node_types.nim: proc newHandlerParams(args: openArray[string], annotations: JsonNode): seq[HandlerParam]
- src/happyx/bindings/python_types.nim: proc newHandlerParams(args: openarray[string], annotations: JsonNode): seq[HandlerParam]
+ src/happyx/bindings/python_types.nim: proc newHandlerParams(args: openArray[string], annotations: JsonNode): seq[HandlerParam]
- src/happyx/bindings/python_types.nim: proc hasHttpMethod(self: Route, httpMethod: string | seq[string] | openarray[string]): bool
+ src/happyx/bindings/python_types.nim: proc hasHttpMethod(self: Route, httpMethod: string | seq[string] | openArray[string]): bool
- src/happyx/spa/state.nim: iterator items[T](self: State[openarray[T]]): T
+ src/happyx/spa/state.nim: iterator items[T](self: State[openArray[T]]): T
```
