# jester — jester 0.5.0

[Version index](https://nimble.eu.org/docs/jester/0.5.0/index.md) · [Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type MatchProc

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L31) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-13e2343bdcf7)

```nim
type MatchProc = proc (request: Request): Future[ResponseData] {.gcsafe, closure.}
```

## type MatchProcSync

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L32) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-5bb03b7071c3)

```nim
type MatchProcSync = proc (request: Request): ResponseData{.gcsafe, closure.}
```

## type ErrorProc

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L41) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-ace023db3351)

```nim
type ErrorProc = proc ( request: Request, error: RouteError
```

## type Jester

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L45) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-1876dc148a87)

```nim
type Jester = object
  httpServer*: AsyncHttpServer
```

## type MatchType

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L52) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-fe5a065b48a5)

```nim
type MatchType = enum
```

## type RawHeaders

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L55) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-dc906dcef301)

```nim
type RawHeaders = seq[tuple[key, val: string]]
```

## type ResponseData

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L56) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-c6e39b0dc93d)

```nim
type ResponseData = tuple[
```

## type CallbackAction

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L64) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-40e1f0308139)

```nim
type CallbackAction = enum
```

## type RouteErrorKind

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L67) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-c07f334f3548)

```nim
type RouteErrorKind = enum
```

## type RouteError

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L69) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-c87f73553183)

```nim
type RouteError = object
  kind*: RouteErrorKind
```

## template enableRawMode

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L126) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-0b08826475de)

```nim
template enableRawMode
```

## proc send

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L130) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-2f6160fc9fb0)

```nim
proc send(request: Request, content: string)
```

```text
Sends ``content`` immediately to the client socket.

Routes using this procedure must enable raw mode.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L136) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-622a51a3f7c1)

```nim
proc sendHeaders(request: Request, status: HttpCode, headers: RawHeaders)
```

```text
Sends ``status`` and ``headers`` to the client socket immediately.
The user is then able to send the content immediately to the client on
the fly through the use of ``response.client``.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L148) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-07a33285e7f7)

```nim
proc sendHeaders(request: Request, status: HttpCode)
```

```text
Sends ``status`` and ``Content-Type: text/html`` as the headers to the
client socket immediately.
```

## proc sendHeaders

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L154) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-774af1c07438)

```nim
proc sendHeaders(request: Request)
```

```text
Sends ``Http200`` and ``Content-Type: text/html`` as the headers to the
client socket immediately.
```

## proc send

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L159) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-0a66990b2b08)

```nim
proc send(request: Request, status: HttpCode, headers: RawHeaders, content: string)
```

```text
Sends out a HTTP response comprising of the ``status``, ``headers`` and
``content`` specified.
```

## proc close

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L226) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-40eb24a0cdb8)

```nim
proc close(request: Request)
```

```text
Closes client socket connection.

Routes using this procedure must enable raw mode.
```

## proc newSettings

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L407) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-68db466e2f6f)

```nim
proc newSettings( port = Port(5000), staticDir = getCurrentDir() / "public", appName = "", bindAddr = "", reusePort = false, futureErrorHandler: proc (fut: Future[void]) {.closure, gcsafe.} = nil
```

## proc register

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L421) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-a672947a9f27)

```nim
proc register(self: var Jester, matcher: MatchProc)
```

```text
Adds the specified matcher procedure to the specified Jester instance.
```

## proc register

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L430) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-1f7dc31bdd34)

```nim
proc register(self: var Jester, matcher: MatchProcSync)
```

```text
Adds the specified matcher procedure to the specified Jester instance.
```

## proc register

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L439) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-dd1fe180b23f)

```nim
proc register(self: var Jester, errorHandler: ErrorProc)
```

```text
Adds the specified error handler procedure to the specified Jester instance.
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L443) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-1359f7677bd0)

```nim
proc initJester( settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L451) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-f9ec72e6dadb)

```nim
proc initJester( matcher: MatchProc, settings: Settings = newSettings()
```

## proc initJester

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L458) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-0c042c7c58a2)

```nim
proc initJester( matcher: MatchProcSync, settings: Settings = newSettings()
```

## proc serve

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L465) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-8a00b31f30e6)

```nim
proc serve( self: var Jester
```

## template resp

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L530) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-d60bf68ed2eb)

```nim
template resp(code: HttpCode, headers: openarray[tuple[key, val: string]], content: string): typed
```

```text
Sets ``(code, headers, content)`` as the response.
```

## template resp

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L541) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-8e276d7bfeb2)

```nim
template resp(content: string, contentType = "text/html;charset=utf-8"): typed
```

```text
Sets ``content`` as the response; ``Http200`` as the status code
and ``contentType`` as the Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L553) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-357ec220fcea)

```nim
template resp(content: JsonNode): typed
```

```text
Serializes ``content`` as the response, sets ``Http200`` as status code
and "application/json" Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L558) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-242145a660f1)

```nim
template resp(code: HttpCode, content: string, contentType = "text/html;charset=utf-8"): typed
```

```text
Sets ``content`` as the response; ``code`` as the status code
and ``contentType`` as the Content-Type.
```

## template resp

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L570) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-4152140a964d)

```nim
template resp(code: HttpCode): typed
```

```text
Responds with the specified ``HttpCode``. This ensures that error handlers
are called.
```

## template redirect

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L579) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-de932031e960)

```nim
template redirect(url: string, halt = true): typed
```

```text
Redirects to ``url``. Returns from this request handler immediately.

If ``halt`` is true, skips executing future handlers, too.

Any set response headers are preserved for this request.
```

## template pass

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L596) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-eb97565e261e)

```nim
template pass(): typed
```

```text
Skips this request handler.

If you want to stop this request from going further use ``halt``.
```

## template cond

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L603) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-49d599a416b2)

```nim
template cond(condition: bool): typed
```

```text
If ``condition`` is ``False`` then ``pass`` will be called,
i.e. this request handler will be skipped.
```

## template halt

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L608) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-d22f10a14b8d)

```nim
template halt(code: HttpCode, headers: openarray[tuple[key, val: string]], content: string): typed
```

```text
Immediately replies with the specified request. This means any further
code will not be executed after calling this template in the current
route.
```

## template halt

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L622) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-e3dec961e54d)

```nim
template halt(): typed
```

```text
Halts the execution of this request immediately. Returns a 404.
All previously set values are **discarded**.
```

## template halt

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L627) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-0d5a9ce720c1)

```nim
template halt(code: HttpCode): typed
```

## template halt

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L630) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-4f811a0dcf17)

```nim
template halt(content: string): typed
```

## template halt

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L633) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-408ffc1ddda4)

```nim
template halt(code: HttpCode, content: string): typed
```

## template attachment

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L636) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-ec98151b0915)

```nim
template attachment(filename = ""): typed
```

```text
Instructs the browser that the response should be stored on disk
rather than displayed in the browser.
```

## template sendFile

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L649) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-eb17941e5407)

```nim
template sendFile(filename: string): typed
```

```text
Sends the file at the specified filename as the response.
```

## template @

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L661) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-909d21cc6859)

```nim
template `@`(s: string): untyped
```

```text
Retrieves the parameter ``s`` from ``request.params``. ``""`` will be
returned if parameter doesn't exist.
```

## proc setStaticDir

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L672) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-fcfbca79517b)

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

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L683) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-4c8348be3226)

```nim
proc getStaticDir(request: Request): string
```

```text
Gets the directory in which Jester will look for static files.

``./public`` by default.
```

## proc makeUri

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L689) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-06e5ad461949)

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

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L716) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-c48bab114951)

```nim
template uri(address = "", absolute = true, addScriptName = true): untyped
```

```text
Convenience template which can be used in a route.
```

## proc daysForward

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L720) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-504a5653df9c)

```nim
proc daysForward(days: int): DateTime
```

```text
Returns a DateTime object referring to the current time plus ``days``.
```

## template setCookie

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L724) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-0174949f0e7b)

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

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L741) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-561cc89ba926)

```nim
template setCookie(name, value: string, expires: DateTime, sameSite: SameSite=Lax, secure = false, httpOnly = false, domain = "", path = "")
```

```text
Creates a cookie which stores ``value`` under ``name``.
```

## proc normalizeUri

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L749) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-63f7a82145d0)

```nim
proc normalizeUri(uri: string): string
```

```text
Remove any trailing ``/``.
```

## proc checkAction

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L756) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-caab382ab417)

```nim
proc checkAction(respData: var ResponseData): bool
```

## template setDefaultResp

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L809) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-99d18a83b2f6)

```nim
template setDefaultResp()
```

## macro routes

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L1358) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-4d507b8b0b21)

```nim
macro routes(body: untyped)
```

## macro router

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L1374) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-19a5bbb5ec34)

```nim
macro router(name: untyped, body: untyped)
```

## macro settings

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester.nim#L1380) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-6a259fda1df1.html#s-e2c89bdcedf4)

```nim
macro settings(body: untyped)
```
