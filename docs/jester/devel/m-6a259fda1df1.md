# jester — jester devel

[Version index](https://nimble.eu.org/docs/jester/devel/index.md) · [Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type MatchProc

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L32) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f243bbb3dba4)

```nim
type MatchProc = proc (request: Request): Future[ResponseData] {.gcsafe, closure.}
```

## type MatchProcSync

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L33) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-e66ab395f2b2)

```nim
type MatchProcSync = proc (request: Request): ResponseData{.gcsafe, closure.}
```

## type ErrorProc

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L42) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-832e0f8795d5)

```nim
type ErrorProc = proc ( request: Request, error: RouteError
```

## type MatchPair

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L46) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-d041de720eb1)

```nim
type MatchPair = tuple
```

## type MatchPairSync

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L50) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-df7e07380b72)

```nim
type MatchPairSync = tuple
```

## type Jester

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L54) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-96c3647330de)

```nim
type Jester = object
  httpServer*: AsyncHttpServer
```

## type MatchType

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L61) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f34e03fbe892)

```nim
type MatchType = enum
```

## type RawHeaders

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L64) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-8880f7476153)

```nim
type RawHeaders = seq[tuple[key, val: string]]
```

## type ResponseHeaders

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L65) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-a631b26e35b1)

```nim
type ResponseHeaders = Option[RawHeaders]
```

## type ResponseData

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L66) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-d8e3ab9bfb02)

```nim
type ResponseData = tuple[
```

## type CallbackAction

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L74) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-7b81ea94957e)

```nim
type CallbackAction = enum
```

## type RouteErrorKind

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L77) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-c5210e747122)

```nim
type RouteErrorKind = enum
```

## type RouteError

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L79) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-4bc2623d1f86)

```nim
type RouteError = object
  kind*: RouteErrorKind
```

## template enableRawMode

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L139) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-20775875956c)

```nim
template enableRawMode
```

## proc send

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L143) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-9a2eb834c76b)

```nim
proc send(request: Request, content: string)
```

```text
Sends ``content`` immediately to the client socket.

Routes using this procedure must enable raw mode.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L149) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f08221192755)

```nim
proc sendHeaders(request: Request, status: HttpCode, headers: RawHeaders)
```

```text
Sends ``status`` and ``headers`` to the client socket immediately.
The user is then able to send the content immediately to the client on
the fly through the use of ``response.client``.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L161) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-5db9207653ca)

```nim
proc sendHeaders(request: Request, status: HttpCode)
```

```text
Sends ``status`` and ``Content-Type: text/html`` as the headers to the
client socket immediately.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L167) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-5bc4dad2dcaf)

```nim
proc sendHeaders(request: Request)
```

```text
Sends ``Http200`` and ``Content-Type: text/html`` as the headers to the
client socket immediately.
```

## proc send

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L172) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-e12eda4599bc)

```nim
proc send(request: Request, status: HttpCode, headers: RawHeaders, content: string)
```

```text
Sends out a HTTP response comprising of the ``status``, ``headers`` and
``content`` specified.
```

## proc close

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L239) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-bc1587693ee1)

```nim
proc close(request: Request)
```

```text
Closes client socket connection.

Routes using this procedure must enable raw mode.
```

## proc newSettings

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L421) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-0aa0e285b2f4)

```nim
proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, maxBody = 8388608, numThreads = 0, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
```

## proc register

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L437) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-5ece226299e3)

```nim
proc register(self: var Jester, matcher: MatchProc)
```

```text
Adds the specified matcher procedure to the specified Jester instance.
```

## proc register

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L446) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f2296307cea4)

```nim
proc register(self: var Jester, matcher: MatchProcSync)
```

```text
Adds the specified matcher procedure to the specified Jester instance.
```

## proc register

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L455) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-a136cf8606b5)

```nim
proc register(self: var Jester, errorHandler: ErrorProc)
```

```text
Adds the specified error handler procedure to the specified Jester instance.
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L459) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-536addcb7cf0)

```nim
proc initJester( settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L467) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-8c1ebde61b8a)

```nim
proc initJester( pair: MatchPair, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L475) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-8d4ee7030484)

```nim
proc initJester( pair: MatchPairSync, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L483) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-a805635aae5d)

```nim
proc initJester( matcher: MatchProc, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L490) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-7881ae5d91d2)

```nim
proc initJester( matcher: MatchProcSync, settings: Settings = newSettings()
```

## proc serve

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L497) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-d180f8764cf6)

```nim
proc serve( self: var Jester
```

## template setHeader

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L547) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-623a728b553d)

```nim
template setHeader(headers: var ResponseHeaders, key, value: string): typed
```

```text
Sets a response header using the given key and value.
Overwrites if the header key already exists.
```

## template resp

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L566) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-1f858c20c37a)

```nim
template resp(code: HttpCode, headers: openarray[tuple[key, val: string]], content: string): typed
```

```text
Sets ``(code, headers, content)`` as the response.
```

## template resp

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L577) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-a149126dc80e)

```nim
template resp(content: string, contentType = "text/html;charset=utf-8"): typed
```

```text
Sets ``content`` as the response; ``Http200`` as the status code
and ``contentType`` as the Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L589) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-211be52d322a)

```nim
template resp(content: JsonNode): typed
```

```text
Serializes ``content`` as the response, sets ``Http200`` as status code
and "application/json" Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L594) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-ebc5366cd199)

```nim
template resp(code: HttpCode, content: string, contentType = "text/html;charset=utf-8"): typed
```

```text
Sets ``content`` as the response; ``code`` as the status code
and ``contentType`` as the Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L606) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-9535875b84ae)

```nim
template resp(code: HttpCode): typed
```

```text
Responds with the specified ``HttpCode``. This ensures that error handlers
are called.
```

## template redirect

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L615) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-d2e155e17e05)

```nim
template redirect(url: string, halt = true): typed
```

```text
Redirects to ``url``. Returns from this request handler immediately.

If ``halt`` is true, skips executing future handlers, too.

Any set response headers are preserved for this request.
```

## template pass

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L632) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-4e2837bced72)

```nim
template pass(): typed
```

```text
Skips this request handler.

If you want to stop this request from going further use ``halt``.
```

## template cond

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L639) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-ca3bf2a91e50)

```nim
template cond(condition: bool): typed
```

```text
If ``condition`` is ``False`` then ``pass`` will be called,
i.e. this request handler will be skipped.
```

## template halt

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L644) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-80c1c5dd6d6e)

```nim
template halt(code: HttpCode, headers: openarray[tuple[key, val: string]], content: string): typed
```

```text
Immediately replies with the specified request. This means any further
code will not be executed after calling this template in the current
route.
```

## template halt

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L658) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-9463a06c0868)

```nim
template halt(): typed
```

```text
Halts the execution of this request immediately. Returns a 404.
All previously set values are **discarded**.
```

## template halt

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L663) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-92c698976667)

```nim
template halt(code: HttpCode): typed
```

## template halt

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L666) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-e6c01b90f680)

```nim
template halt(content: string): typed
```

## template halt

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L669) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-354426277450)

```nim
template halt(code: HttpCode, content: string): typed
```

## template attachment

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L672) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-4479820692d5)

```nim
template attachment(filename = ""): typed
```

```text
Instructs the browser that the response should be stored on disk
rather than displayed in the browser.
```

## template sendFile

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L685) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-2793a3a7923c)

```nim
template sendFile(filename: string): typed
```

```text
Sends the file at the specified filename as the response.
```

## template @

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L697) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-d8d5bc1d8446)

```nim
template `@`(s: string): untyped
```

```text
Retrieves the parameter ``s`` from ``request.params``. ``""`` will be
returned if parameter doesn't exist.
```

## proc setStaticDir

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L708) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-959bda36c1bb)

```nim
proc setStaticDir(request: Request, dir: string)
```

```text
Sets the directory in which Jester will look for static files. It is
``./public`` by default.

The files will be served like so:

./public/css/style.css ``->`` http://example.com/css/style.css

(``./public`` is not included in the final URL)
```

## proc getStaticDir

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L719) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-5fa59835a05c)

```nim
proc getStaticDir(request: Request): string
```

```text
Gets the directory in which Jester will look for static files.

``./public`` by default.
```

## proc makeUri

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L725) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f28619fa6358)

```nim
proc makeUri(request: Request, address = "", absolute = true, addScriptName = true): string
```

```text
Creates a URI based on the current request. If ``absolute`` is true it will
add the scheme (Usually 'http://'), `request.host` and `request.port`.
If ``addScriptName`` is true `request.appName` will be prepended before
``address``.
```

## template uri

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L752) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-7e37bf9cfa2d)

```nim
template uri(address = "", absolute = true, addScriptName = true): untyped
```

```text
Convenience template which can be used in a route.
```

## template responseHeaders

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L756) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-a473a0a8d27f)

```nim
template responseHeaders(): var ResponseHeaders
```

```text
Access the Option[RawHeaders] response headers
```

## proc daysForward

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L762) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-3b31268f8ea9)

```nim
proc daysForward(days: int): DateTime
```

```text
Returns a DateTime object referring to the current time plus ``days``.
```

## template setCookie

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L766) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-58f5f5569cc0)

```nim
template setCookie(headersOpt: var ResponseHeaders, name, value: string, expires="", sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
```

## template setCookie

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L776) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f7a0fea83b7f)

```nim
template setCookie(name, value: string, expires="", sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
```

```text
Creates a cookie which stores ``value`` under ``name``.

The SameSite argument determines the level of CSRF protection that
you wish to adopt for this cookie. It's set to Lax by default which
should protect you from most vulnerabilities. Note that this is only
supported by some browsers:
https://caniuse.com/#feat=same-site-cookie-attribute
```

## template setCookie

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L788) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-707a17c7f157)

```nim
template setCookie(name, value: string, expires: DateTime, sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
```

```text
Creates a cookie which stores ``value`` under ``name``.
```

## proc normalizeUri

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L796) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-f1d0ad1e09fd)

```nim
proc normalizeUri(uri: string): string
```

```text
Remove any trailing ``/``.
```

## proc checkAction

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L803) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-b25aafe2b6de)

```nim
proc checkAction(respData: var ResponseData): bool
```

## template setDefaultResp

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L856) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-4a3dccb3771d)

```nim
template setDefaultResp()
```

## macro routes

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L1426) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-d316c26c214d)

```nim
macro routes(body: untyped)
```

## macro router

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L1440) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-314d57a22393)

```nim
macro router(name: untyped, body: untyped)
```

## macro settings

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester.nim#L1446) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-6a259fda1df1.html#s-73b08db720e9)

```nim
macro settings(body: untyped)
```
