# happyx/ssr/docs/autodocs — happyx 4.7.4

[Version index](https://nimble.eu.org/docs/happyx/4.7.4/index.md) · [Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ApiDocObject

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L24) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-5db23042cee2)

```nim
type ApiDocObject = object
  description*: string
  src*: string
  path*: string
  httpMethod*: seq[string]
  pathParams*: seq[PathParamObj]
  models*: seq[RequestModelObj]
```

## proc newApiDocObject

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L32) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-f916c589d0ff)

```nim
proc newApiDocObject(httpMethod: seq[string], description, src, path: string, pathParams: seq[PathParamObj], models: seq[RequestModelObj]): ApiDocObject
```

## proc fetchPathParams

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L38) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-992a2186b180)

```nim
proc fetchPathParams(route: var string): tuple[pathParams, models: NimNode]
```

```text
Retrieves all docstrings from the route and adds them to openapi.
```

## proc fetchModelFields

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L76) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-cce7c3b9ebc3)

```nim
proc fetchModelFields(): NimNode
```

## proc genApiDoc

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L94) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-77e6f10bb562)

```nim
proc genApiDoc(body: var NimNode): NimNode
```

```text
Returns API route
```

## proc procApiDocs

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L164) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-faec3592d045)

```nim
proc procApiDocs(docsData: NimNode): NimNode
```

## proc happyxDocs

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L255) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-73490f095eba)

```nim
proc happyxDocs(docsData: NimNode): NimNode
```

```text
Procedure that helps to generate docs route for HappyX
```

## proc openApiDocs

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/ssr/docs/autodocs.nim#L262) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-9dcc28c7ab25.html#s-7e46a71bb1e2)

```nim
proc openApiDocs(docsData: NimNode): NimNode
```

```text
Procedure that helps to generate docs route for OpenAPI
```
