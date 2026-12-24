# chronos/apps/http/httpserver — chronos devel

[Version index](https://nimble.eu.org/docs/chronos/devel/index.md) · [Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type HttpServerFlags

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L24) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-c0c73841c6b9)

```nim
type HttpServerFlags {.pure.} = enum
```

## type HttpServerError

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L38) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-6abad97d14ac)

```nim
type HttpServerError {.pure.} = enum
```

## type HttpServerState

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L41) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-ba3c298ab1a2)

```nim
type HttpServerState {.pure.} = enum
```

## type HttpProcessError

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L44) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-950ebeae3e54)

```nim
type HttpProcessError = object
  kind*: HttpServerError
  code*: HttpCode
  exc*: ref HttpError
  remote*: Opt[TransportAddress]
```

## type ConnectionFence

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L50) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-672580aa6e51)

```nim
type ConnectionFence = Result[HttpConnectionRef, HttpProcessError]
```

```text
Result type that can contain either a valid ``HttpConnectionRef`` or an
``HttpProcessError``.
```

## type RequestFence

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L53) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-fc56c659a6e6)

```nim
type RequestFence = Result[HttpRequestRef, HttpProcessError]
```

```text
Result type that can contain either a valid ``HttpRequestRef`` or an
``HttpProcessError``.
```

## type HttpRequestFlags

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L57) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-7e29d9b8c427)

```nim
type HttpRequestFlags {.pure.} = enum
```

## type HttpResponseFlags

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L60) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-77d7c85db417)

```nim
type HttpResponseFlags {.pure.} = enum
```

## type HttpResponseStreamType

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L63) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-8ed1793abc1a)

```nim
type HttpResponseStreamType {.pure.} = enum
```

## type HttpProcessExitType

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L66) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-914b7ed1f524)

```nim
type HttpProcessExitType {.pure.} = enum
```

## type HttpResponseState

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L69) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-3f41deb2ce94)

```nim
type HttpResponseState {.pure.} = enum
```

## type HttpProcessCallback

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L72) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-485ac53370d2)

```nim
type HttpProcessCallback =
```

## type HttpProcessCallback2

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L76) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-d7f1cee7ac27)

```nim
type HttpProcessCallback2 =
```

## type HttpConnectionCallback

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L80) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-13fcda41477d)

```nim
type HttpConnectionCallback =
```

## type HttpCloseConnectionCallback

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L85) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-95b9d16b4bd1)

```nim
type HttpCloseConnectionCallback =
```

## type HttpConnectionHolder

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L89) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-c61b18ba4b73)

```nim
type HttpConnectionHolder = object of RootObj
  connection*: HttpConnectionRef
  server*: HttpServerRef
  future*: Future[void]
  transp*: StreamTransport
  acceptMoment*: Moment
  connectionId*: string
```

## type HttpConnectionHolderRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L97) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-be40203c45b6)

```nim
type HttpConnectionHolderRef = ref HttpConnectionHolder
```

## type HttpServer

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L99) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-e21a9702cba5)

```nim
type HttpServer = object of RootObj
  instance*: StreamServer
  address*: TransportAddress
  maxConnections*: int
  backlogSize*: int
  baseUri*: Uri
  serverIdent*: string
  flags*: set[HttpServerFlags]
  socketFlags*: set[ServerFlags]
  connections*: OrderedTable[string, HttpConnectionHolderRef]
  acceptLoop*: Future[void].Raising([])
  lifetime*: Future[void]
  headersTimeout*: Duration
  bufferSize*: int
  maxHeadersSize*: int
  maxRequestBodySize*: int
  processCallback*: HttpProcessCallback2
  createConnCallback*: HttpConnectionCallback
```

## type HttpServerRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L120) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-24f87c459950)

```nim
type HttpServerRef = ref HttpServer
```

## type HttpRequest

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L122) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-afb9457a4d1c)

```nim
type HttpRequest = object of RootObj
  state*: HttpState
  headers*: HttpTable
  query*: HttpTable
  rawPath*: string
  uri*: Uri
  scheme*: string
  version*: HttpVersion
  meth*: HttpMethod
  contentEncodings*: seq[ContentEncodingFlags]
  transferEncodings*: seq[TransferEncodingFlags]
  requestFlags*: set[HttpRequestFlags]
  contentLength*: int
  contentTypeData*: Opt[ContentTypeData]
  connection*: HttpConnectionRef
  response*: Opt[HttpResponseRef]
```

## type HttpRequestRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L142) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-b99eba3ecbc7)

```nim
type HttpRequestRef = ref HttpRequest
```

## type HttpResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L144) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-652b0b71fa84)

```nim
type HttpResponse = object of RootObj
  status*: HttpCode
  version*: HttpVersion
  state*: HttpResponseState
  connection*: HttpConnectionRef
  streamType*: HttpResponseStreamType
```

## type HttpResponseRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L155) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-813232019d8b)

```nim
type HttpResponseRef = ref HttpResponse
```

## type HttpConnection

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L157) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-dbb0658197ed)

```nim
type HttpConnection = object of RootObj
  state*: HttpState
  server*: HttpServerRef
  transp*: StreamTransport
  mainReader*: AsyncStreamReader
  mainWriter*: AsyncStreamWriter
  reader*: AsyncStreamReader
  writer*: AsyncStreamWriter
  closeCb*: HttpCloseConnectionCallback
  createMoment*: Moment
  currentRawQuery*: Opt[string]
```

## type HttpConnectionRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L170) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-a1e612abd3c2)

```nim
type HttpConnectionRef = ref HttpConnection
```

## type MiddlewareHandleCallback

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L172) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-7b80844682aa)

```nim
type MiddlewareHandleCallback = proc( middleware: HttpServerMiddlewareRef, request: RequestFence, handler: HttpProcessCallback2): Future[HttpResponseRef] {.
```

## type HttpServerMiddleware

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L177) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-875a8ac7a1fd)

```nim
type HttpServerMiddleware = object of RootObj
  handler*: MiddlewareHandleCallback
```

## type HttpServerMiddlewareRef

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L180) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-193007a98b4e)

```nim
type HttpServerMiddlewareRef = ref HttpServerMiddleware
```

## type ByteChar

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L182) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-e2837ad09e3d)

```nim
type ByteChar = string | seq[byte]
```

## proc defaultResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L197) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-e59181f2b21c)

```nim
proc defaultResponse(exc: ref CatchableError): HttpResponseRef
```

## proc defaultResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L199) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-fd0bbc9daa3d)

```nim
proc defaultResponse(msg: HttpMessage): HttpResponseRef
```

## proc error

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L208) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-9af569898132)

```nim
proc error(e: HttpProcessError): HttpServerError
```

## proc new

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L245) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-15b9650217a1)

```nim
proc new( htype: typedesc[HttpServerRef], address: TransportAddress, processCallback: HttpProcessCallback2, serverFlags: set[HttpServerFlags] = {}, socketFlags: set[ServerFlags] = {ReuseAddr}, serverUri = Uri(), serverIdent = "", maxConnections: int = -1, bufferSize: int = chronosTransportDefaultBufferSize, backlogSize: int = DefaultBacklogSize, httpHeadersTimeout = 10.seconds, maxHeadersSize: int = 8192,
```

## proc new

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L300) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-1ec8cc69a798)

```nim
proc new( htype: typedesc[HttpServerRef], address: TransportAddress, processCallback: HttpProcessCallback, serverFlags: set[HttpServerFlags] = {}, socketFlags: set[ServerFlags] = {ReuseAddr}, serverUri = Uri(), serverIdent = "", maxConnections: int = -1, bufferSize: int = chronosTransportDefaultBufferSize, backlogSize: int = DefaultBacklogSize, httpHeadersTimeout = 10.seconds, maxHeadersSize: int = 8192,
```

## proc getResponseState

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L352) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-5496f7542742)

```nim
proc getResponseState(response: HttpResponseRef): HttpResponseState
```

## proc getResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L364) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-1e93f2afbffc)

```nim
proc getResponse(req: HttpRequestRef): HttpResponseRef
```

## proc getHostname

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L379) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-18c1f024a845)

```nim
proc getHostname(server: HttpServerRef): string
```

## proc defaultResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L385) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-b1d7138f67ef)

```nim
proc defaultResponse(): HttpResponseRef
```

```text
Create an empty response to return when request processor got no request.
```

## proc defaultResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L389) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-8283015da3fb)

```nim
proc defaultResponse(exc: ref CatchableError): HttpResponseRef
```

```text
Create response with error code based on exception type.
```

## proc defaultResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L401) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-91e05f64ca22)

```nim
proc defaultResponse(msg: HttpMessage): HttpResponseRef
```

## proc defaultResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L404) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-55e406ca9e78)

```nim
proc defaultResponse(err: HttpProcessError): HttpResponseRef
```

## proc dropResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L407) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-37b5dd2b01d3)

```nim
proc dropResponse(): HttpResponseRef
```

## proc codeResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L410) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-915996f1a710)

```nim
proc codeResponse(status: HttpCode): HttpResponseRef
```

## proc dumbResponse

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L413) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-dd2685347da9)

```nim
proc dumbResponse(): HttpResponseRef {.
```

## proc hasBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L425) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-9c73201760b6)

```nim
proc hasBody(request: HttpRequestRef): bool
```

```text
Returns ``true`` if request has body.
```

## proc updateRequest

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L440) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-78771992f503)

```nim
proc updateRequest(request: HttpRequestRef, scheme: string, meth: HttpMethod, version: HttpVersion, requestUri: string, headers: HttpTable): HttpResultMessage[void]
```

```text
Update HTTP request object using base request object with new properties.
```

## proc updateRequest

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L574) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-b82fcf412d7d)

```nim
proc updateRequest(request: HttpRequestRef, meth: HttpMethod, requestUri: string, headers: HttpTable): HttpResultMessage[void]
```

```text
Update HTTP request object using base request object with new properties.
```

## proc updateRequest

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L581) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-0cb98f202fd7)

```nim
proc updateRequest(request: HttpRequestRef, requestUri: string, headers: HttpTable): HttpResultMessage[void]
```

```text
Update HTTP request object using base request object with new properties.
```

## proc updateRequest

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L587) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-a6b3dbddb195)

```nim
proc updateRequest(request: HttpRequestRef, requestUri: string): HttpResultMessage[void]
```

```text
Update HTTP request object using base request object with new properties.
```

## proc updateRequest

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L593) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-61de25402e4d)

```nim
proc updateRequest(request: HttpRequestRef, headers: HttpTable): HttpResultMessage[void]
```

```text
Update HTTP request object using base request object with new properties.
```

## proc getBodyReader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L628) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-f2c5deca28c7)

```nim
proc getBodyReader(request: HttpRequestRef): HttpResult[HttpBodyReader]
```

```text
Returns stream's reader instance which can be used to read request's body.

Please be sure to handle ``Expect`` header properly.

Streams which was obtained using this procedure must be closed to avoid
leaks.
```

## proc handleExpect

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L649) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-89ee14762cf1)

```nim
proc handleExpect(request: HttpRequestRef) {.
```

## proc getBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L663) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-c6d57ce0e62a)

```nim
proc getBody(request: HttpRequestRef): Future[seq[byte]] {.
```

## proc consumeBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L680) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-138c4a281200)

```nim
proc consumeBody(request: HttpRequestRef): Future[void] {.
```

## proc getAcceptInfo

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L695) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-35148247e099)

```nim
proc getAcceptInfo(request: HttpRequestRef): Result[AcceptInfo, cstring]
```

```text
Returns value of `Accept` header as `AcceptInfo` object.

If ``Accept`` header is missing in request headers, ``*/*`` content
type will be returned.
```

## proc preferredContentMediaType

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L702) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-cc4f1ee331a4)

```nim
proc preferredContentMediaType(acceptHeader: string): MediaType
```

```text
Returns preferred content-type using ``Accept`` header value specified by
string ``acceptHeader``.
```

## proc preferredContentType

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L716) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-8fcdcdac4360)

```nim
proc preferredContentType(acceptHeader: string, types: varargs[MediaType]
```

## proc preferredContentMediaType

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L797) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-6dd1dde2d70d)

```nim
proc preferredContentMediaType(request: HttpRequestRef): MediaType
```

```text
Returns preferred content-type using ``Accept`` header specified by
client in request ``request``.
```

## proc preferredContentType

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L802) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-7562012b6b3d)

```nim
proc preferredContentType(request: HttpRequestRef, types: varargs[MediaType]
```

## proc init

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L943) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-5265977497bd)

```nim
proc init(value: var HttpConnection, server: HttpServerRef, transp: StreamTransport)
```

## proc gracefulCloseWait

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L977) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-85a40eea17cb)

```nim
proc gracefulCloseWait(conn: HttpConnectionRef) {.async: (raises: []).}
```

## proc closeWait

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L986) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-c723f8bb18db)

```nim
proc closeWait(conn: HttpConnectionRef): Future[void] {.
```

## proc closeWait

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1009) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-ad81b1375db3)

```nim
proc closeWait(req: HttpRequestRef) {.async: (raises: []).}
```

## proc keepalive=

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1028) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-00d871dc2ef9)

```nim
proc `keepalive=`(resp: HttpResponseRef, value: bool)
```

## proc keepalive

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1035) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-67d66d55c980)

```nim
proc keepalive(resp: HttpResponseRef): bool
```

## proc remote

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1060) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-ab9ece316272)

```nim
proc remote(request: HttpRequestRef): Opt[TransportAddress]
```

```text
Returns remote address of HTTP request's connection.
```

## proc local

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1064) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-5aa6ae51d9e8)

```nim
proc local(request: HttpRequestRef): Opt[TransportAddress]
```

```text
Returns local address of HTTP request's connection.
```

## proc getRequestFence

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1068) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-d95ba13fd8fa)

```nim
proc getRequestFence(server: HttpServerRef, connection: HttpConnectionRef): Future[RequestFence] {.
```

## proc getConnectionFence

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1095) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-d9fbb6530561)

```nim
proc getConnectionFence(server: HttpServerRef, transp: StreamTransport): Future[ConnectionFence] {.
```

## proc state

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1221) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-d7c45e348b6d)

```nim
proc state(server: HttpServerRef): HttpServerState
```

```text
Returns current HTTP server's state.
```

## proc start

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1234) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-9c01b9404017)

```nim
proc start(server: HttpServerRef)
```

```text
Starts HTTP server.
```

## proc stop

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1239) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-374306359226)

```nim
proc stop(server: HttpServerRef) {.async: (raises: []).}
```

```text
Stop HTTP server from accepting new connections.
```

## proc drop

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1244) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-b942f5e83b3b)

```nim
proc drop(server: HttpServerRef) {.async: (raises: []).}
```

```text
Drop all pending HTTP connections.
```

## proc closeWait

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1254) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-08831fa91cb3)

```nim
proc closeWait(server: HttpServerRef) {.async: (raises: []).}
```

```text
Stop HTTP server and drop all the pending connections.
```

## proc join

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1262) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-99ca6d815581)

```nim
proc join(server: HttpServerRef): Future[void] {.
```

## proc getMultipartReader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1267) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-078d015bc68a)

```nim
proc getMultipartReader(req: HttpRequestRef): HttpResult[MultiPartReaderRef]
```

```text
Create new MultiPartReader interface for specific request.
```

## proc post

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1282) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-3fad824a4275)

```nim
proc post(req: HttpRequestRef): Future[HttpTable] {.
```

## proc setHeader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1381) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-d943eadeb7b2)

```nim
proc setHeader(resp: HttpResponseRef, key, value: string)
```

```text
Sets value of header ``key`` to ``value``.
```

## proc setHeaderDefault

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1386) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-38e3733368a9)

```nim
proc setHeaderDefault(resp: HttpResponseRef, key, value: string)
```

```text
Sets value of header ``key`` to ``value``, only if header ``key`` is not
present in the headers table.
```

## proc addHeader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1392) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-69a35cf434d3)

```nim
proc addHeader(resp: HttpResponseRef, key, value: string)
```

```text
Adds value ``value`` to header's ``key`` value.
```

## proc getHeader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1397) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-6d6d83924999)

```nim
proc getHeader(resp: HttpResponseRef, key: string, default: string = ""): string
```

```text
Returns value of header with name ``name`` or ``default``, if header is
not present in the table.
```

## proc hasHeader

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1403) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-2f9048c20c6f)

```nim
proc hasHeader(resp: HttpResponseRef, key: string): bool
```

```text
Returns ``true`` if header with name ``key`` present in the headers table.
```

## proc sendBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1469) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-96cc9a2d60b2)

```nim
proc sendBody(resp: HttpResponseRef, pbytes: pointer, nbytes: int) {.
```

## proc sendBody

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1490) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-9d52a82c7e23)

```nim
proc sendBody(resp: HttpResponseRef, data: ByteChar) {.
```

## proc sendError

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1496) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-0339686766f4)

```nim
proc sendError(resp: HttpResponseRef, code: HttpCode, body = "") {.
```

## proc prepare

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1517) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-85a75bb0f7c7)

```nim
proc prepare(resp: HttpResponseRef, streamType = HttpResponseStreamType.Chunked) {.
```

## proc prepareChunked

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1550) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-0bfd21d5b2c2)

```nim
proc prepareChunked(resp: HttpResponseRef): Future[void] {.
```

## proc preparePlain

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1557) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-fd86d1f1b935)

```nim
proc preparePlain(resp: HttpResponseRef): Future[void] {.
```

## proc prepareSSE

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1564) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-b51d4f467f06)

```nim
proc prepareSSE(resp: HttpResponseRef): Future[void] {.
```

## proc send

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1569) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-c3b80fd507ac)

```nim
proc send(resp: HttpResponseRef, pbytes: pointer, nbytes: int) {.
```

## proc send

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1585) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-1da61d124401)

```nim
proc send(resp: HttpResponseRef, data: ByteChar) {.
```

## proc sendChunk

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1600) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-7863dc3cd234)

```nim
proc sendChunk(resp: HttpResponseRef, pbytes: pointer, nbytes: int): Future[void] {.
```

## proc sendChunk

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1605) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-1a594b406184)

```nim
proc sendChunk(resp: HttpResponseRef, data: ByteChar): Future[void] {.
```

## proc sendEvent

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1609) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-9c1a5f236a87)

```nim
proc sendEvent(resp: HttpResponseRef, eventName: string, data: string): Future[void] {.
```

## proc finish

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1624) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-2f0e0a28c947)

```nim
proc finish(resp: HttpResponseRef) {.
```

## proc respond

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1640) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-c474f0c1213c)

```nim
proc respond(req: HttpRequestRef, code: HttpCode, content: ByteChar, headers: HttpTable): Future[HttpResponseRef] {.
```

## proc respond

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1653) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-d1cb5a231e8b)

```nim
proc respond(req: HttpRequestRef, code: HttpCode, content: ByteChar): Future[HttpResponseRef] {.
```

## proc respond

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1659) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-4d8c0d5fbfa9)

```nim
proc respond(req: HttpRequestRef, code: HttpCode): Future[HttpResponseRef] {.
```

## proc redirect

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1664) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-e598a518beb4)

```nim
proc redirect(req: HttpRequestRef, code: HttpCode, location: string, headers: HttpTable): Future[HttpResponseRef] {.
```

## proc redirect

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1676) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-dc9a1d9bafe3)

```nim
proc redirect(req: HttpRequestRef, code: HttpCode, location: Uri, headers: HttpTable): Future[HttpResponseRef] {.
```

## proc redirect

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1686) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-62f89621cf3d)

```nim
proc redirect(req: HttpRequestRef, code: HttpCode, location: Uri): Future[HttpResponseRef] {.
```

## proc redirect

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1692) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-92d9c6ef5983)

```nim
proc redirect(req: HttpRequestRef, code: HttpCode, location: string): Future[HttpResponseRef] {.
```

## proc responded

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1698) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-ca7e3d5a4461)

```nim
proc responded(req: HttpRequestRef): bool
```

```text
Returns ``true`` if request ``req`` has been responded or responding.
```

## proc remoteAddress

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1708) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-7f05dea2158f)

```nim
proc remoteAddress(conn: HttpConnectionRef): TransportAddress {.
```

## proc remoteAddress

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1716) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-41de2c4ce2aa)

```nim
proc remoteAddress(request: HttpRequestRef): TransportAddress {.
```

## proc requestInfo

[Source](https://github.com/status-im/nim-chronos/blob/4df99a511ad12ee90fe758004c22d9e6fac83e60/chronos/apps/http/httpserver.nim#L1721) · [Declaration](https://nimble.eu.org/docs/chronos/devel/m-4f68acf5c84f.html#s-6d428be086da)

```nim
proc requestInfo(req: HttpRequestRef, contentType = "text/plain"): string
```

```text
Returns comprehensive information about request for specific content
type.

Only two content-types are supported: "text/text" and "text/html".
```
