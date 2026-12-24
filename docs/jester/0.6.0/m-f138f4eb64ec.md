# jester/request — jester 0.6.0

[Version index](https://nimble.eu.org/docs/jester/0.6.0/index.md) · [Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Request

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L18) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-448557aa0ede)

```nim
type Request = object
  settings*: Settings
```

## proc body

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L24) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-bcbe64f32987)

```nim
proc body(req: Request): string
```

```text
Body of the request, only for POST.

You're probably looking for ``formData``
instead.
```

## proc headers

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L34) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-2748b1e8b6b9)

```nim
proc headers(req: Request): HttpHeaders
```

```text
Headers received with the request.
Retrieving these is case insensitive.
```

## proc path

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L45) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-85652423ff15)

```nim
proc path(req: Request): string
```

```text
Path of request without the query string.
```

## proc query

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L58) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-4ff1e8c21906)

```nim
proc query(req: Request): string
```

```text
Query string of request
```

## proc reqMethod

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L71) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-a46f8e17466d)

```nim
proc reqMethod(req: Request): HttpMethod
```

```text
Request method, eg. HttpGet, HttpPost
```

## proc reqMeth

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L78) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-2ebb6a4e4f97)

```nim
proc reqMeth(req: Request): HttpMethod {.deprecated.}
```

## proc ip

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L81) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-2286e52e799d)

```nim
proc ip(req: Request): string
```

```text
IP address of the requesting client.
```

## proc params

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L94) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-00d3d1b30b1a)

```nim
proc params(req: Request): Table[string, string]
```

```text
Parameters from the pattern and the query string.
```

## proc formData

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L119) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-7233aab42178)

```nim
proc formData(req: Request): MultiData
```

## proc matches

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L124) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-b879e46aa268)

```nim
proc matches(req: Request): array[MaxSubpatterns, string]
```

## proc secure

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L127) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-394261e073dc)

```nim
proc secure(req: Request): bool
```

## proc port

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L138) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-6d1df58a6b91)

```nim
proc port(req: Request): int
```

## proc host

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L144) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-bb2269e44e84)

```nim
proc host(req: Request): string
```

## proc appName

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L147) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-67ffbfdb5ada)

```nim
proc appName(req: Request): string
```

```text
This is set by the user in ``run``, it is
overriden by the "SCRIPT_NAME" scgi
parameter.
```

## proc pathInfo

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L170) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-4264fe425c93)

```nim
proc pathInfo(req: Request): string
```

```text
This is ``.path`` without ``.appName``.
```

## proc cookies

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L175) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-5ce48770d593)

```nim
proc cookies(req: Request): Table[string, string]
```

```text
Cookies from the browser.
```

## proc initRequest

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L184) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-a3463e29a6b1)

```nim
proc initRequest(req: NativeRequest, settings: Settings): Request {.inline.}
```

## proc getNativeReq

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L190) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-a10ebe880149)

```nim
proc getNativeReq(req: Request): NativeRequest
```

## proc setPatternParams

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L194) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-0066a55cce2d)

```nim
proc setPatternParams(req: var Request, p: Table[string, string])
```

## proc setReMatches

[Source](https://github.com/dom96/jester/blob/2dfac077170c62cd6ffc73e3dcfa29d29c641dcf/jester/request.nim#L197) · [Declaration](https://nimble.eu.org/docs/jester/0.6.0/m-f138f4eb64ec.html#s-1801b3191d15)

```nim
proc setReMatches(req: var Request, r: array[MaxSubpatterns, string])
```
