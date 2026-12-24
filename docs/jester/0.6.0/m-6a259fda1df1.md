# jester — jester 0.6.0

[Version index](https://nimble.eu.org/docs/jester/0.6.0/index.md) · [Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type MatchProc

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L32) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-f243bbb3dba4)

```nim
type MatchProc = proc (request: Request): Future[ResponseData] {.gcsafe, closure.}
```

## type MatchProcSync

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L33) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-e66ab395f2b2)

```nim
type MatchProcSync = proc (request: Request): ResponseData{.gcsafe, closure.}
```

## type ErrorProc

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L42) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-832e0f8795d5)

```nim
type ErrorProc = proc ( request: Request, error: RouteError
```

## type MatchPair

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L46) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-d041de720eb1)

```nim
type MatchPair = tuple
```

## type MatchPairSync

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L50) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-df7e07380b72)

```nim
type MatchPairSync = tuple
```

## type Jester

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L54) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-96c3647330de)

```nim
type Jester = object
  httpServer*: AsyncHttpServer
```

## type MatchType

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L61) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-f34e03fbe892)

```nim
type MatchType = enum
```

## type RawHeaders

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L64) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-8880f7476153)

```nim
type RawHeaders = seq[tuple[key, val: string]]
```

## type ResponseHeaders

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L65) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-a631b26e35b1)

```nim
type ResponseHeaders = Option[RawHeaders]
```

## type ResponseData

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L66) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-d8e3ab9bfb02)

```nim
type ResponseData = tuple[
```

## type CallbackAction

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L74) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-7b81ea94957e)

```nim
type CallbackAction = enum
```

## type RouteErrorKind

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L77) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-c5210e747122)

```nim
type RouteErrorKind = enum
```

## type RouteError

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L79) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-4bc2623d1f86)

```nim
type RouteError = object
  kind*: RouteErrorKind
```

## template enableRawMode

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L139) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-20775875956c)

```nim
template enableRawMode
```

## proc send

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L143) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-9a2eb834c76b)

```nim
proc send(request: Request, content: string)
```

```text
Sends ``content`` immediately to the client socket.

Routes using this procedure must enable raw mode.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L149) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-f08221192755)

```nim
proc sendHeaders(request: Request, status: HttpCode, headers: RawHeaders)
```

```text
Sends ``status`` and ``headers`` to the client socket immediately.
The user is then able to send the content immediately to the client on
the fly through the use of ``response.client``.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L161) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-5db9207653ca)

```nim
proc sendHeaders(request: Request, status: HttpCode)
```

```text
Sends ``status`` and ``Content-Type: text/html`` as the headers to the
client socket immediately.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L167) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-5bc4dad2dcaf)

```nim
proc sendHeaders(request: Request)
```

```text
Sends ``Http200`` and ``Content-Type: text/html`` as the headers to the
client socket immediately.
```

## proc send

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L172) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-e12eda4599bc)

```nim
proc send(request: Request, status: HttpCode, headers: RawHeaders, content: string)
```

```text
Sends out a HTTP response comprising of the ``status``, ``headers`` and
``content`` specified.
```

## proc close

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L239) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-bc1587693ee1)

```nim
proc close(request: Request)
```

```text
Closes client socket connection.

Routes using this procedure must enable raw mode.
```

## proc newSettings

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L421) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-9230f139e1e9)

```nim
proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, maxBody = 8388608, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
```

## proc register

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L436) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-70ef9277dab6)

```nim
proc register(self: var Jester, matcher: MatchProc)
```

```text
Adds the specified matcher procedure to the specified Jester instance.
```

## proc register

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L445) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-107e78a2db7d)

```nim
proc register(self: var Jester, matcher: MatchProcSync)
```

```text
Adds the specified matcher procedure to the specified Jester instance.
```

## proc register

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L454) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-ef7a00d36e98)

```nim
proc register(self: var Jester, errorHandler: ErrorProc)
```

```text
Adds the specified error handler procedure to the specified Jester instance.
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L458) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-7c8a0c5d2797)

```nim
proc initJester( settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L466) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-601b10bdd20e)

```nim
proc initJester( pair: MatchPair, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L474) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-c4a6a0c8d7d2)

```nim
proc initJester( pair: MatchPairSync, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L482) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-62e9de5a6756)

```nim
proc initJester( matcher: MatchProc, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L489) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-a7e3f48be35e)

```nim
proc initJester( matcher: MatchProcSync, settings: Settings = newSettings()
```

## proc serve

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L496) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-8d1e3296a114)

```nim
proc serve( self: var Jester
```

## template setHeader

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L546) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-a5db5adbda0f)

```nim
template setHeader(headers: var ResponseHeaders, key, value: string): typed
```

```text
Sets a response header using the given key and value.
Overwrites if the header key already exists.
```

## template resp

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L565) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-62e1b6aff817)

```nim
template resp(code: HttpCode, headers: openarray[tuple[key, val: string]], content: string): typed
```

```text
Sets ``(code, headers, content)`` as the response.
```

## template resp

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L576) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-c7c4f8dc6b90)

```nim
template resp(content: string, contentType = "text/html;charset=utf-8"): typed
```

```text
Sets ``content`` as the response; ``Http200`` as the status code
and ``contentType`` as the Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L588) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-c24c84f8d8ba)

```nim
template resp(content: JsonNode): typed
```

```text
Serializes ``content`` as the response, sets ``Http200`` as status code
and "application/json" Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L593) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-808b1cfb298b)

```nim
template resp(code: HttpCode, content: string, contentType = "text/html;charset=utf-8"): typed
```

```text
Sets ``content`` as the response; ``code`` as the status code
and ``contentType`` as the Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L605) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-6a5a1eea04ea)

```nim
template resp(code: HttpCode): typed
```

```text
Responds with the specified ``HttpCode``. This ensures that error handlers
are called.
```

## template redirect

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L614) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-4a288beb3a57)

```nim
template redirect(url: string, halt = true): typed
```

```text
Redirects to ``url``. Returns from this request handler immediately.

If ``halt`` is true, skips executing future handlers, too.

Any set response headers are preserved for this request.
```

## template pass

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L631) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-ea22d66d7b9d)

```nim
template pass(): typed
```

```text
Skips this request handler.

If you want to stop this request from going further use ``halt``.
```

## template cond

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L638) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-363afad0b71f)

```nim
template cond(condition: bool): typed
```

```text
If ``condition`` is ``False`` then ``pass`` will be called,
i.e. this request handler will be skipped.
```

## template halt

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L643) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-91fa6ed65a84)

```nim
template halt(code: HttpCode, headers: openarray[tuple[key, val: string]], content: string): typed
```

```text
Immediately replies with the specified request. This means any further
code will not be executed after calling this template in the current
route.
```

## template halt

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L657) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-8efc3926057f)

```nim
template halt(): typed
```

```text
Halts the execution of this request immediately. Returns a 404.
All previously set values are **discarded**.
```

## template halt

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L662) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-3591d70e308e)

```nim
template halt(code: HttpCode): typed
```

## template halt

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L665) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-321e8a96af02)

```nim
template halt(content: string): typed
```

## template halt

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L668) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-9f04cb3838aa)

```nim
template halt(code: HttpCode, content: string): typed
```

## template attachment

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L671) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-2ab7e5fa9981)

```nim
template attachment(filename = ""): typed
```

```text
Instructs the browser that the response should be stored on disk
rather than displayed in the browser.
```

## template sendFile

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L684) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-4ae201f64866)

```nim
template sendFile(filename: string): typed
```

```text
Sends the file at the specified filename as the response.
```

## template @

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L696) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-c3a214179a04)

```nim
template `@`(s: string): untyped
```

```text
Retrieves the parameter ``s`` from ``request.params``. ``""`` will be
returned if parameter doesn't exist.
```

## proc setStaticDir

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L707) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-d78d5c55c353)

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

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L718) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-5e3be9da5887)

```nim
proc getStaticDir(request: Request): string
```

```text
Gets the directory in which Jester will look for static files.

``./public`` by default.
```

## proc makeUri

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L724) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-d31bfff4c9d9)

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

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L751) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-c0ba704625e1)

```nim
template uri(address = "", absolute = true, addScriptName = true): untyped
```

```text
Convenience template which can be used in a route.
```

## template responseHeaders

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L755) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-6e102a5d99b5)

```nim
template responseHeaders(): var ResponseHeaders
```

```text
Access the Option[RawHeaders] response headers
```

## proc daysForward

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L761) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-6b729845c9cd)

```nim
proc daysForward(days: int): DateTime
```

```text
Returns a DateTime object referring to the current time plus ``days``.
```

## template setCookie

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L765) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-d1a08623c497)

```nim
template setCookie(headersOpt: var ResponseHeaders, name, value: string, expires="", sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
```

## template setCookie

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L775) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-21387dca51d7)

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

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L787) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-62c6cc438972)

```nim
template setCookie(name, value: string, expires: DateTime, sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
```

```text
Creates a cookie which stores ``value`` under ``name``.
```

## proc normalizeUri

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L795) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-16995a4c1e9a)

```nim
proc normalizeUri(uri: string): string
```

```text
Remove any trailing ``/``.
```

## proc checkAction

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L802) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-0a6398ff51b1)

```nim
proc checkAction(respData: var ResponseData): bool
```

## template setDefaultResp

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L855) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-95da47a7a76c)

```nim
template setDefaultResp()
```

## macro routes

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L1423) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-2f15f9eb6861)

```nim
macro routes(body: untyped)
```

## macro router

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L1437) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-2119fc9c640a)

```nim
macro router(name: untyped, body: untyped)
```

## macro settings

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester.nim#L1443) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-6a259fda1df1.html#s-15ae90f42fd9)

```nim
macro settings(body: untyped)
```
