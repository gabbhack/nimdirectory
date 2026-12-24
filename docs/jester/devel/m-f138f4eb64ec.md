# jester/request — jester devel

[Version index](https://nimble.eu.org/docs/jester/devel/index.md) · [Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const MaxSubpatterns

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L9) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-ebbe187f931f)

```nim
const MaxSubpatterns = 20
```

## type Request

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L24) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-2a80647382dd)

```nim
type Request = object
  settings*: Settings
```

## proc body

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L30) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-31de1824708a)

```nim
proc body(req: Request): string
```

```text
Body of the request, only for POST.

You're probably looking for ``formData``
instead.
```

## proc headers

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L40) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-30289545f390)

```nim
proc headers(req: Request): HttpHeaders
```

```text
Headers received with the request.
Retrieving these is case insensitive.
```

## proc path

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L51) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-0260e389ec72)

```nim
proc path(req: Request): string
```

```text
Path of request without the query string.
```

## proc query

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L64) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-ae52a5cbfa7a)

```nim
proc query(req: Request): string
```

```text
Query string of request
```

## proc reqMethod

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L77) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-b54b65ab4620)

```nim
proc reqMethod(req: Request): HttpMethod
```

```text
Request method, eg. HttpGet, HttpPost
```

## proc reqMeth

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L84) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-db31459c3ea1)

```nim
proc reqMeth(req: Request): HttpMethod {.deprecated.}
```

## proc ip

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L87) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-064f19bdd033)

```nim
proc ip(req: Request): string
```

```text
IP address of the requesting client.
```

## proc params

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L100) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-04ccf86ddbf3)

```nim
proc params(req: Request): Table[string, string]
```

```text
Parameters from the pattern and the query string.
```

## proc formData

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L125) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-41d87f90e9dd)

```nim
proc formData(req: Request): MultiData
```

## proc matches

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L130) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-065032cb13ab)

```nim
proc matches(req: Request): array[MaxSubpatterns, string]
```

## proc secure

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L133) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-56009d89f057)

```nim
proc secure(req: Request): bool
```

## proc port

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L144) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-074b2eaaeb93)

```nim
proc port(req: Request): int
```

## proc host

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L150) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-76aaf9d7f20a)

```nim
proc host(req: Request): string
```

## proc appName

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L153) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-336bac0849bf)

```nim
proc appName(req: Request): string
```

```text
This is set by the user in ``run``, it is
overriden by the "SCRIPT_NAME" scgi
parameter.
```

## proc pathInfo

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L176) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-c386bb1bcdca)

```nim
proc pathInfo(req: Request): string
```

```text
This is ``.path`` without ``.appName``.
```

## proc cookies

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L181) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-d2f04fbacc08)

```nim
proc cookies(req: Request): Table[string, string]
```

```text
Cookies from the browser.
```

## proc initRequest

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L190) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-7caa1d5acf5a)

```nim
proc initRequest(req: NativeRequest, settings: Settings): Request {.inline.}
```

## proc getNativeReq

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L196) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-1f8608e89f69)

```nim
proc getNativeReq(req: Request): NativeRequest
```

## proc setPatternParams

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L200) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-813ba41f9e95)

```nim
proc setPatternParams(req: var Request, p: Table[string, string])
```

## proc setReMatches

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L203) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-17004b2db721)

```nim
proc setReMatches(req: var Request, r: array[MaxSubpatterns, string])
```

## proc findRe

[Source](https://github.com/dom96/jester/blob/00f6536a27b8f308c2e1025f3792396a4d703711/jester/request.nim#L206) · [Declaration](https://nimble.eu.org/docs/jester/devel/m-f138f4eb64ec.html#s-833b88b9e4a1)

```nim
proc findRe(s: string, pattern: Regex2, matches: var array[MaxSubpatterns, string]): int
```

```text
std/re-compatible ``find`` backed by nitely regex: returns the start
index of the first match or -1, and fills ``matches`` with the capture
group texts (group 1 ends up in ``matches[0]``, and so on).
```
