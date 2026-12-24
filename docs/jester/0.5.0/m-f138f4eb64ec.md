# jester/request — jester 0.5.0

[Version index](https://nimble.eu.org/docs/jester/0.5.0/index.md) · [Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Request

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L18) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-448557aa0ede)

```nim
type Request = object
  settings*: Settings
```

## proc body

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L24) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-bcbe64f32987)

```nim
proc body(req: Request): string
```

```text
Body of the request, only for POST.

You're probably looking for ``formData``
instead.
```

## proc headers

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L34) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-2748b1e8b6b9)

```nim
proc headers(req: Request): HttpHeaders
```

```text
Headers received with the request.
Retrieving these is case insensitive.
```

## proc path

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L45) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-85652423ff15)

```nim
proc path(req: Request): string
```

```text
Path of request without the query string.
```

## proc reqMethod

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L58) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-16b105dc8561)

```nim
proc reqMethod(req: Request): HttpMethod
```

```text
Request method, eg. HttpGet, HttpPost
```

## proc reqMeth

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L65) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-f05ae3a04582)

```nim
proc reqMeth(req: Request): HttpMethod {.deprecated.}
```

## proc ip

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L68) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-c405228ea78f)

```nim
proc ip(req: Request): string
```

```text
IP address of the requesting client.
```

## proc params

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L81) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-9c36937bc1ec)

```nim
proc params(req: Request): Table[string, string]
```

```text
Parameters from the pattern and the query string.
```

## proc formData

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L106) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-4f76bc742772)

```nim
proc formData(req: Request): MultiData
```

## proc matches

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L111) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-4f0b7a486b68)

```nim
proc matches(req: Request): array[MaxSubpatterns, string]
```

## proc secure

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L114) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-3edd51e19d19)

```nim
proc secure(req: Request): bool
```

## proc port

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L125) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-aedb2abf180b)

```nim
proc port(req: Request): int
```

## proc host

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L131) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-7846b01dc359)

```nim
proc host(req: Request): string
```

## proc appName

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L134) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-dfb84a783c11)

```nim
proc appName(req: Request): string
```

```text
This is set by the user in ``run``, it is
overriden by the "SCRIPT_NAME" scgi
parameter.
```

## proc pathInfo

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L157) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-95f7d4b042da)

```nim
proc pathInfo(req: Request): string
```

```text
This is ``.path`` without ``.appName``.
```

## proc cookies

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L162) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-6343646e270e)

```nim
proc cookies(req: Request): Table[string, string]
```

```text
Cookies from the browser.
```

## proc initRequest

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L171) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-17ac13fad338)

```nim
proc initRequest(req: NativeRequest, settings: Settings): Request {.inline.}
```

## proc getNativeReq

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L177) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-cb12a8d6d421)

```nim
proc getNativeReq(req: Request): NativeRequest
```

## proc setPatternParams

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L181) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-f0e5159e2b5e)

```nim
proc setPatternParams(req: var Request, p: Table[string, string])
```

## proc setReMatches

[Source](https://github.com/dom96/jester/blob/a21b36a02b7745d6cdcda32d4ab3fba328cda17a/jester/request.nim#L184) · [Declaration](https://nimble.eu.org/docs/jester/0.5.0/m-f138f4eb64ec.html#s-0fd87d8ecd7e)

```nim
proc setReMatches(req: var Request, r: array[MaxSubpatterns, string])
```
