# prologue 0.6.6 API

Reference: [prologue](https://nimble.eu.org/docs/prologue/0.6.6/) · source · 523 indexed declarations

Commit: 81c8c1d7c7f4947c28eeeac55648f6edd1be37f1 · Compiler: unknown · Coverage: 58%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/prologue/core/response.nim(5, 11) Error: cannot open file: pkg/cookiejar
```

## Declared requirements

```text
nim >= 1.6.0
regex >= 0.20.0
nimcrypto >= 0.5.4
cookiejar >= 0.2.0
httpx >= 0.3.7
logue >= 0.2.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [prologue/auth/auth](https://nimble.eu.org/docs/prologue/0.6.6/m-55b1c05472f7.md): 4 declarations
- [prologue/auth/users](https://nimble.eu.org/docs/prologue/0.6.6/m-cc1661957223.md): 3 declarations
- [prologue/cache/lfucache](https://nimble.eu.org/docs/prologue/0.6.6/m-76fc6e309414.md): 11 declarations
- [prologue/cache/lrucache](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.md): 15 declarations
- [prologue/core/application](https://nimble.eu.org/docs/prologue/0.6.6/m-578d2b09cf69.md): 41 declarations
- [prologue/core/async/sync](https://nimble.eu.org/docs/prologue/0.6.6/m-bc7a55345d0f.md): 42 declarations
- [prologue/core/beast/request](https://nimble.eu.org/docs/prologue/0.6.6/m-835bb824494f.md): 24 declarations
- [prologue/core/beast/server](https://nimble.eu.org/docs/prologue/0.6.6/m-9df85c394c9f.md): 5 declarations
- [prologue/core/configure](https://nimble.eu.org/docs/prologue/0.6.6/m-a56955f6ebca.md): 23 declarations
- [prologue/core/constants](https://nimble.eu.org/docs/prologue/0.6.6/m-f72904f8a7f3.md): 3 declarations
- [prologue/core/context](https://nimble.eu.org/docs/prologue/0.6.6/m-b61f73882b49.md): 76 declarations
- [prologue/core/encode](https://nimble.eu.org/docs/prologue/0.6.6/m-6ee2b9e2d9af.md): 6 declarations
- [prologue/core/form](https://nimble.eu.org/docs/prologue/0.6.6/m-0db61dd3fc5b.md): 2 declarations
- [prologue/core/group](https://nimble.eu.org/docs/prologue/0.6.6/m-e0e1b4980c11.md): 3 declarations
- [prologue/core/httpcore/httplogue](https://nimble.eu.org/docs/prologue/0.6.6/m-83860df7e466.md): 16 declarations
- [prologue/core/httpexception](https://nimble.eu.org/docs/prologue/0.6.6/m-44287dd7bdfa.md): 7 declarations
- [prologue/core/middlewaresbase](https://nimble.eu.org/docs/prologue/0.6.6/m-31862b0c3a1d.md): 5 declarations
- [prologue/core/naive/request](https://nimble.eu.org/docs/prologue/0.6.6/m-7a662e222afc.md): 24 declarations
- [prologue/core/naive/server](https://nimble.eu.org/docs/prologue/0.6.6/m-3c4a4bd3cd5b.md): 6 declarations
- [prologue/core/nativesettings](https://nimble.eu.org/docs/prologue/0.6.6/m-c0fc8043809e.md): 10 declarations
- [prologue/core/pages](https://nimble.eu.org/docs/prologue/0.6.6/m-92414855e5df.md): 4 declarations
- [prologue/core/request](https://nimble.eu.org/docs/prologue/0.6.6/m-e49ec3809569.md): 6 declarations
- [prologue/core/response](https://nimble.eu.org/docs/prologue/0.6.6/m-17a55c4d45f5.md): 23 declarations
- [prologue/core/route](https://nimble.eu.org/docs/prologue/0.6.6/m-ce3b8a3eac35.md): 19 declarations
- [prologue/core/server](https://nimble.eu.org/docs/prologue/0.6.6/m-36fbeb61aad2.md): 4 declarations
- [prologue/core/types](https://nimble.eu.org/docs/prologue/0.6.6/m-67606ff220b5.md): 32 declarations
- [prologue/core/uid](https://nimble.eu.org/docs/prologue/0.6.6/m-cc2ab9711f32.md): 1 declarations
- [prologue/core/urandom](https://nimble.eu.org/docs/prologue/0.6.6/m-6c86fdc6758c.md): 5 declarations
- [prologue/core/utils](https://nimble.eu.org/docs/prologue/0.6.6/m-375803350bfc.md): 9 declarations
- [prologue/i18n/i18n](https://nimble.eu.org/docs/prologue/0.6.6/m-254f560092ab.md): 9 declarations
- [prologue/middlewares/auth](https://nimble.eu.org/docs/prologue/0.6.6/m-480cfd36d5b1.md): 1 declarations
- [prologue/middlewares/clickjacking](https://nimble.eu.org/docs/prologue/0.6.6/m-a886dae318f3.md): 1 declarations
- [prologue/middlewares/cors](https://nimble.eu.org/docs/prologue/0.6.6/m-d126523774a2.md): 1 declarations
- [prologue/middlewares/csrf](https://nimble.eu.org/docs/prologue/0.6.6/m-318d9c57fc81.md): 9 declarations
- [prologue/middlewares/sessions/memorysession](https://nimble.eu.org/docs/prologue/0.6.6/m-878377dddb9b.md): 1 declarations
- [prologue/middlewares/sessions/redissession](https://nimble.eu.org/docs/prologue/0.6.6/m-5a27de57c363.md): 1 declarations
- [prologue/middlewares/sessions/sessionsbase](https://nimble.eu.org/docs/prologue/0.6.6/m-3f89a0d4334d.md): 1 declarations
- [prologue/middlewares/sessions/signedcookiesession](https://nimble.eu.org/docs/prologue/0.6.6/m-11d81b5db94e.md): 1 declarations
- [prologue/middlewares/staticfile](https://nimble.eu.org/docs/prologue/0.6.6/m-ed3c3b060811.md): 2 declarations
- [prologue/middlewares/staticfilevirtualpath](https://nimble.eu.org/docs/prologue/0.6.6/m-6359a3b4f7bb.md): 1 declarations
- [prologue/middlewares/utils](https://nimble.eu.org/docs/prologue/0.6.6/m-97cd3829781b.md): 7 declarations
- [prologue/mocking/mocking](https://nimble.eu.org/docs/prologue/0.6.6/m-95d21b44abb3.md): 5 declarations
- [prologue/openapi/openapi](https://nimble.eu.org/docs/prologue/0.6.6/m-3a17b19f7084.md): 6 declarations
- [prologue/security/hasher](https://nimble.eu.org/docs/prologue/0.6.6/m-4000cc7a875f.md): 4 declarations
- [prologue/signing/signing](https://nimble.eu.org/docs/prologue/0.6.6/m-b0272fdb66d8.md): 17 declarations
- [prologue/signing/signingbase](https://nimble.eu.org/docs/prologue/0.6.6/m-f56622c744d8.md): 4 declarations
- [prologue/validater/basic](https://nimble.eu.org/docs/prologue/0.6.6/m-a0106cf33851.md): 3 declarations
- [prologue/validater/validater](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.md): 19 declarations
- [prologue/websocket/websocket](https://nimble.eu.org/docs/prologue/0.6.6/m-037b4c2f743b.md): 1 declarations

## API diff

0.6.6 → devel: 5 added, 3 removed, 6 changed. [0.6.6](https://nimble.eu.org/docs/prologue/0.6.6/index.md) → [devel](https://nimble.eu.org/docs/prologue/devel/index.md)

```diff
- requires nim >= 1.6.0
- requires nimcrypto >= 0.5.4
+ requires nim >= 2.0.0
+ requires nimcrypto >= 0.6.0
- src/prologue/core/beast/server.nim: proc serveAsync(app: Prologue, callback: proc (request: NativeRequest): Future[void] {.closure, gcsafe.}, ) {.inline, async.}
+ src/prologue/core/beast/server.nim: proc serveAsync(app: Prologue, callback: proc (request: NativeRequest): Future[void] {.closure, gcsafe.}, ) {.async.}
- src/prologue/core/constants.nim: const PrologueVersion = "0.6.6"
+ src/prologue/core/constants.nim: const PrologueVersion = "0.6.10"
- src/prologue/core/context.nim: type HandlerAsync = proc(ctx: Context): Future[void] {.closure, gcsafe.}
+ src/prologue/core/context.nim: type HandlerAsync = proc(ctx: Context): Future[void] {.closure, gcsafe, asyncRaises.}
- src/prologue/core/context.nim: type ErrorHandler = proc(ctx: Context): Future[void] {.nimcall, gcsafe.}
+ src/prologue/core/context.nim: type ErrorHandler = proc(ctx: Context): Future[void] {.nimcall, gcsafe, asyncRaises.}
- src/prologue/core/context.nim: proc newErrorHandlerTable(initialSize = defaultInitialSize): ErrorHandlerTable
+ src/prologue/core/context.nim: proc newErrorHandlerTable(initialSize = tables.defaultInitialSize): ErrorHandlerTable
- src/prologue/signing/signing.nim: type BaseDigestType = sha1 | sha2 | keccak | ripemd | blake2
+ src/prologue/signing/signing.nim: type BaseDigestType = sha1 | sha224 | sha256 | sha384 | sha512 | sha512_224 | sha512_256 | keccak | ripemd | blake2
- src/prologue/core/beast/request.nim: type NativeRequest = httpx.Request
- src/prologue/core/beast/request.nim: func hostName(request: Request): string {.inline.}
- src/prologue/websocket/websocket.nim: proc newWebSocket(ctx: Context): Future[WebSocket]
+ src/prologue/core/asyncbackend.nim: const useKairos = asyncBackend == "chronos" or defined(features.prologue.kairos)
+ src/prologue/core/beast/request.nim: proc hostName(request: Request): string {.inline.}
+ src/prologue/core/contenttype.nim: type MediaType = object
  mainType*: string
  subType*: string
  parameters*: Table[string, string]
+ src/prologue/core/contenttype.nim: proc parseContentType(headerValue: string): MediaType
+ src/prologue/core/contenttype.nim: proc `$`(mediaType: MediaType): string
```
