# httpbeast — httpbeast devel

[Version index](https://nimble.eu.org/docs/httpbeast/devel/index.md) · [Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Request

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L45) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-295516c8c779)

```nim
type Request = object
  client*: SocketHandle
```

## type OnRequest

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L54) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-bdcd7d9d162f)

```nim
type OnRequest = proc (req: Request): Future[void] {.gcsafe.}
```

## type Settings

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L58) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-410028d8c2f5)

```nim
type Settings = object
  port*: Port
  bindAddr*: string
  domain*: Domain
  numThreads*: int
  loggers*: seq[Logger]
  reusePort*: bool
  listenBacklog*: cint
```

## type HttpBeastDefect

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L79) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-5a1b8075b648)

```nim
type HttpBeastDefect = ref object of Defect
```

## proc initSettings

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L88) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-f1ff6b76f1a0)

```nim
proc initSettings(port: Port = Port(8080), bindAddr: string = "", numThreads: int = 0, startup: Startup = doNothing(), domain = Domain.AF_INET, reusePort = true, listenBacklog = SOMAXCONN): Settings
```

## proc unsafeSend

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L409) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-980e80402449)

```nim
proc unsafeSend(req: Request, data: string) {.inline.}
```

```text
Sends the specified data on the request socket.

This function can be called as many times as necessary.

It does not
check whether the socket is in a state that can be written so be
careful when using it.
```

## proc send

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L435) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-101017c1c215)

```nim
proc send(req: Request, code: HttpCode, body: string, headers="")
```

```text
Responds with the specified HttpCode and body.

**Warning:** This can only be called once in the OnRequest callback.
```

## proc send

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L469) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-f92a623daf30)

```nim
proc send(req: Request, code: HttpCode)
```

```text
Responds with the specified HttpCode. The body of the response
is the same as the HttpCode description.
```

## proc send

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L474) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-4fcb00e909a5)

```nim
proc send(req: Request, body: string, code = Http200) {.inline.}
```

```text
Sends a HTTP 200 OK response with the specified body.

**Warning:** This can only be called once in the OnRequest callback.
```

## proc httpMethod

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L480) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-11fddec36f3b)

```nim
proc httpMethod(req: Request): Option[HttpMethod] {.inline.}
```

```text
Parses the request's data to find the request HttpMethod.
```

## proc path

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L484) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-717cb02e64fa)

```nim
proc path(req: Request): Option[string] {.inline.}
```

```text
Parses the request's data to find the request target.
```

## proc headers

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L489) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-7487f15b2923)

```nim
proc headers(req: Request): Option[HttpHeaders]
```

```text
Parses the request's data to get the headers.
```

## proc body

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L494) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-f6f84cc9c7be)

```nim
proc body(req: Request): Option[string]
```

```text
Retrieves the body of the request.
```

## proc ip

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L510) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-107cc3a81f3e)

```nim
proc ip(req: Request): string
```

```text
Retrieves the IP address that the request was made from.
```

## proc id

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L514) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-1ddcbea5c73e)

```nim
proc id(req: Request): uint
```

```text
Retrieves the ID of the request
```

## proc forget

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L518) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-b7f2ce065ef3)

```nim
proc forget(req: Request)
```

```text
Unregisters the underlying request's client socket from httpbeast's
event loop.

This is useful when you want to register ``req.client`` in your own
event loop, for example when wanting to integrate httpbeast into a
websocket library.
```

## proc run

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L542) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-df36865e80a2)

```nim
proc run(onRequest: OnRequest, settings: Settings)
```

```text
Starts the HTTP server and calls `onRequest` for each request.

The ``onRequest`` procedure returns a ``Future[void]`` type. But
unlike most asynchronous procedures in Nim, it can return ``nil``
for better performance, when no async operations are needed.
```

## proc run

[Source](https://github.com/dom96/httpbeast/blob/75008aaba497479df4023d52880086deae6385e3/src/httpbeast.nim#L579) · [Declaration](https://nimble.eu.org/docs/httpbeast/devel/m-09eca2bfdf8a.html#s-da584d523bb0)

```nim
proc run(onRequest: OnRequest) {.inline.}
```

```text
Starts the HTTP server with default settings. Calls `onRequest` for each
request.

See the other ``run`` proc for more info.
```
